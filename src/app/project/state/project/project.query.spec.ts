import { firstValueFrom } from 'rxjs';
import { IssueStatus, JIssue } from '@trungk18/interface/issue';
import { ProjectStore } from './project.store';
import { ProjectQuery } from './project.query';

const issue = (id: string, status: IssueStatus): JIssue => ({ id, status } as JIssue);

describe('ProjectQuery.issueCountByStatus$', () => {
  let store: ProjectStore;
  let query: ProjectQuery;

  beforeEach(() => {
    store = new ProjectStore();
    query = new ProjectQuery(store);
  });

  it('counts issues per status', async () => {
    store.update({
      issues: [
        issue('1', IssueStatus.BACKLOG),
        issue('2', IssueStatus.BACKLOG),
        issue('3', IssueStatus.DONE)
      ]
    });
    const counts = await firstValueFrom(query.issueCountByStatus$);
    expect(counts[IssueStatus.BACKLOG]).toBe(2);
    expect(counts[IssueStatus.DONE]).toBe(1);
  });

  it('has every status as a key with 0 when empty', async () => {
    store.update({ issues: [] });
    const counts = await firstValueFrom(query.issueCountByStatus$);
    expect(counts).toEqual({
      [IssueStatus.BACKLOG]: 0,
      [IssueStatus.SELECTED]: 0,
      [IssueStatus.IN_PROGRESS]: 0,
      [IssueStatus.DONE]: 0
    });
  });

  it('emits updated counts when the issue list changes', async () => {
    store.update({ issues: [issue('1', IssueStatus.BACKLOG)] });
    const seen: Record<IssueStatus, number>[] = [];
    const sub = query.issueCountByStatus$.subscribe((c) => seen.push(c));
    store.update({ issues: [issue('1', IssueStatus.SELECTED), issue('2', IssueStatus.SELECTED)] });
    sub.unsubscribe();
    const last = seen[seen.length - 1];
    expect(last[IssueStatus.BACKLOG]).toBe(0);
    expect(last[IssueStatus.SELECTED]).toBe(2);
  });
});
