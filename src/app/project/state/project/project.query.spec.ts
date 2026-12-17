import { IssueStatus } from '@trungk18/interface/issue';
import { ProjectQuery } from './project.query';

describe('ProjectQuery', () => {
  it('returns the highest list position of the status, not the count', () => {
    const store: any = {
      getValue: () => ({
        issues: [
          { status: IssueStatus.BACKLOG, listPosition: 1 },
          { status: IssueStatus.BACKLOG, listPosition: 5 },
          { status: IssueStatus.SELECTED, listPosition: 9 }
        ]
      })
    };
    const query = new ProjectQuery(store);
    expect(query.lastIssuePosition(IssueStatus.BACKLOG)).toBe(5);
    expect(query.lastIssuePosition(IssueStatus.DONE)).toBe(0);
  });
});
