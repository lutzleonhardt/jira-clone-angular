import { BoardDndListComponent } from './board-dnd-list.component';
import { createInitialFilterState } from '@trungk18/project/state/filter/filter.store';
import { FilterService } from '@trungk18/project/state/filter/filter.service';
import { JIssue } from '@trungk18/interface/issue';

describe('BoardDndListComponent recently updated filter', () => {
  const component = new BoardDndListComponent({} as any, {} as any);
  const daysAgo = (n: number) => new Date(Date.now() - n * 86400000).toISOString();
  const issue = (id: string, updatedAt: string) =>
    ({ id, title: id, userIds: [], status: 'backlog', updatedAt } as unknown as JIssue);
  const issues = [issue('new', daysAgo(1)), issue('old', daysAgo(10))];

  it('shows all issues when off', () => {
    expect(component.filterIssues(issues, createInitialFilterState())).toHaveLength(2);
  });

  it('shows only issues updated within three days when on', () => {
    const result = component.filterIssues(issues, {
      ...createInitialFilterState(),
      recentlyUpdated: true
    });
    expect(result.map((i) => i.id)).toEqual(['new']);
  });

  it('combines with other filters', () => {
    const result = component.filterIssues(issues, {
      ...createInitialFilterState(),
      recentlyUpdated: true,
      searchTerm: 'old'
    });
    expect(result).toHaveLength(0);
  });

  it('toggles and resets in the service', () => {
    let state = createInitialFilterState();
    const store: any = { update: (fn: any) => (state = typeof fn === 'function' ? fn(state) : { ...state, ...fn }) };
    const service = new FilterService(store);
    service.toggleRecentlyUpdated();
    expect(state.recentlyUpdated).toBe(true);
    service.resetAll();
    expect(state.recentlyUpdated).toBe(false);
  });
});
