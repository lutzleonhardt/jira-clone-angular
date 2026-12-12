import { describe, expect, it } from 'vitest';
import { JIssue } from '@trungk18/interface/issue';
import { BoardDndListComponent } from '@trungk18/project/components/board/board-dnd-list/board-dnd-list.component';
import { IssueUtil } from './issue';

const issue = (title: string, description?: string) =>
  ({ id: title, title, description, userIds: [], status: 'Backlog' }) as unknown as JIssue;

describe('IssueUtil.matchesTerm', () => {
  it('matches a term found only in the description', () => {
    expect(IssueUtil.matchesTerm(issue('Alpha', 'fix the Login page'), ' login ')).toBe(true);
  });

  it('matches by title and hides when neither matches', () => {
    expect(IssueUtil.matchesTerm(issue('Alpha', 'x'), 'alp')).toBe(true);
    expect(IssueUtil.matchesTerm(issue('Alpha', 'x'), 'zzz')).toBe(false);
  });

  it('does not throw without a description', () => {
    expect(IssueUtil.matchesTerm(issue('Alpha'), 'alp')).toBe(true);
    expect(IssueUtil.matchesTerm(issue('Alpha'), 'zzz')).toBe(false);
  });
});

describe('BoardDndListComponent.filterIssues', () => {
  const filter = (searchTerm: string) => ({
    onlyMyIssue: false,
    ignoreResolved: false,
    searchTerm,
    userIds: []
  });
  const run = (issues: JIssue[], term: string) =>
    BoardDndListComponent.prototype.filterIssues.call({}, issues, filter(term));

  it('keeps description-only matches and everything for an empty term', () => {
    const issues = [issue('Alpha', 'needle here'), issue('Beta', 'nothing'), issue('Gamma')];
    expect(run(issues, 'needle')).toEqual([issues[0]]);
    expect(run(issues, '')).toEqual(issues);
  });
});
