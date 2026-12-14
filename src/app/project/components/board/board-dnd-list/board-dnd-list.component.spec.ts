import { IssueStatus, JIssue } from '@trungk18/interface/issue';
import { BoardDndListComponent } from './board-dnd-list.component';

const issue = (id: string, status: IssueStatus, listPosition: number) =>
  ({ id, status, listPosition } as JIssue);

describe('BoardDndListComponent drop', () => {
  it('keeps a card dropped at the top of another column at the top', () => {
    const updated: JIssue[] = [];
    const projectService = { updateIssue: (i: JIssue) => updated.push({ ...i }) };
    const component = new BoardDndListComponent(projectService as never, {} as never);

    const moved = issue('m', IssueStatus.BACKLOG, 1);
    const target = [issue('a', IssueStatus.SELECTED, 1), issue('b', IssueStatus.SELECTED, 2)];

    component.drop({
      item: { data: moved },
      previousContainer: { data: [moved] },
      container: { data: target, id: IssueStatus.SELECTED },
      previousIndex: 0,
      currentIndex: 0
    } as never);

    const last = (id: string) => [...updated].reverse().find((i) => i.id === id);
    expect(last('m')?.listPosition).toBe(1);
    expect(last('m')?.status).toBe(IssueStatus.SELECTED);
    expect(last('a')?.listPosition).toBe(2);
    expect(last('b')?.listPosition).toBe(3);
  });
});
