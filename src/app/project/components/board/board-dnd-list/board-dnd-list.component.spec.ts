import { BehaviorSubject } from 'rxjs';
import { IssueStatus, JIssue } from '@trungk18/interface/issue';
import { FilterQuery } from '@trungk18/project/state/filter/filter.query';
import { FilterService } from '@trungk18/project/state/filter/filter.service';
import { FilterStore } from '@trungk18/project/state/filter/filter.store';
import { ProjectQuery } from '@trungk18/project/state/project/project.query';
import { ProjectService } from '@trungk18/project/state/project/project.service';
import { ProjectStore } from '@trungk18/project/state/project/project.store';
import { BoardDndListComponent } from './board-dnd-list.component';

const issue = (id: string, title: string): JIssue =>
  ({ id, title, description: '', status: IssueStatus.BACKLOG, userIds: [] } as unknown as JIssue);

const all = (): JIssue[] => [
  issue('1', 'alpha'),
  issue('2', 'alpha two'),
  issue('3', 'beta'),
  issue('4', 'gamma'),
  issue('5', 'delta')
];

describe('BoardDndListComponent column header', () => {
  let issues$: BehaviorSubject<JIssue[]>;
  let store: ProjectStore;
  let filter: FilterService;
  let component: BoardDndListComponent;

  beforeEach(() => {
    store = new ProjectStore();
    const filterStore = new FilterStore();
    filter = new FilterService(filterStore);
    store.update({ issues: all() });
    issues$ = new BehaviorSubject<JIssue[]>(all());
    component = new BoardDndListComponent(
      { updateIssue: () => undefined } as unknown as ProjectService,
      new FilterQuery(filterStore),
      new ProjectQuery(store)
    );
    component.status = IssueStatus.BACKLOG;
    component.currentUserId = 'u1';
    component.issues$ = issues$;
    component.ngOnInit();
  });

  it('shows the plain count when nothing is hidden', () => {
    expect(component.issuesCount).toBe('5');
  });

  it('shows "X of Y" when a filter hides issues', () => {
    filter.updateSearchTerm('alpha');
    expect(component.issuesCount).toBe('2 of 5');
    expect(component.issues.length).toBe(2);
  });

  it('shows "0 of N" when a filter hides all issues', () => {
    filter.updateSearchTerm('nomatch');
    expect(component.issuesCount).toBe('0 of 5');
  });

  it('returns to the plain count when the filter is cleared', () => {
    filter.updateSearchTerm('alpha');
    filter.updateSearchTerm('');
    expect(component.issuesCount).toBe('5');
  });

  it('follows the total when an issue is added', () => {
    filter.updateSearchTerm('alpha');
    const next = [...all(), issue('6', 'epsilon')];
    store.update({ issues: next });
    issues$.next(next);
    expect(component.issuesCount).toBe('2 of 6');
  });
});
