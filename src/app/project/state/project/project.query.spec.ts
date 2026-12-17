import { IssueStatus } from '@trungk18/interface/issue';
import { ProjectQuery } from './project.query';

describe('ProjectQuery', () => {
  it('returns the highest list position of the status, not the issue count', () => {
    const store: any = {
      _select: () => ({ pipe: () => null }),
      getValue: () => ({
        issues: [
          { status: IssueStatus.BACKLOG, listPosition: 2 },
          { status: IssueStatus.BACKLOG, listPosition: 5 },
          { status: IssueStatus.DONE, listPosition: 9 }
        ]
      })
    };
    const query = new ProjectQuery(store);
    expect(query.lastIssuePosition(IssueStatus.BACKLOG)).toBe(5);
    expect(query.lastIssuePosition(IssueStatus.SELECTED)).toBe(0);
  });
});
