import { IssueStatus, JIssue } from '@trungk18/interface/issue';
import { createInitialFilterState } from '@trungk18/project/state/filter/filter.store';
import { BoardDndListComponent } from './board-dnd-list.component';

describe('BoardDndListComponent.filterIssues', () => {
  const component = new BoardDndListComponent({} as any, {} as any);
  component.currentUserId = 'u1';

  const issue = (id: string, dueDate: string | undefined, status: IssueStatus, userIds: string[] = ['u1']) =>
    ({ id, title: id, dueDate, status, userIds } as unknown as JIssue);

  const issues = [
    issue('late', '2000-01-01', IssueStatus.IN_PROGRESS),
    issue('lateDone', '2000-01-01', IssueStatus.DONE),
    issue('lateOther', '2000-01-01', IssueStatus.BACKLOG, ['u2']),
    issue('future', '2999-01-01', IssueStatus.BACKLOG),
    issue('none', undefined, IssueStatus.BACKLOG)
  ];
  const ids = (filter = {}) =>
    component.filterIssues(issues, { ...createInitialFilterState(), ...filter }).map((i) => i.id);

  it('keeps only overdue issues while active', () => {
    expect(ids({ overdue: true })).toEqual(['late', 'lateOther']);
  });

  it('combines with the other filters', () => {
    expect(ids({ overdue: true, ignoreResolved: true, onlyMyIssue: true })).toEqual(['late']);
    expect(ids({ overdue: true, searchTerm: 'Other' })).toEqual(['lateOther']);
    expect(ids({ overdue: true, userIds: ['u2'] })).toEqual(['lateOther']);
  });

  it('leaves the board unchanged while inactive', () => {
    expect(ids()).toHaveLength(5);
  });
});
