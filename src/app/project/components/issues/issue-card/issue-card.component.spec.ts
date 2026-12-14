import { IssueCardComponent } from './issue-card.component';
import { JIssue } from '@trungk18/interface/issue';

describe('IssueCardComponent', () => {
  let component: IssueCardComponent;

  beforeEach(() => {
    component = new IssueCardComponent({} as any, {} as any);
  });

  it('shows the estimate as hours', () => {
    component.issue = { estimate: 5 } as JIssue;
    expect(component.estimateText).toBe('5h');
  });

  it('shows nothing without an estimate', () => {
    component.issue = { estimate: undefined } as JIssue;
    expect(component.estimateText).toBe('');
    component.issue = { estimate: null } as JIssue;
    expect(component.estimateText).toBe('');
    component.issue = { estimate: 0 } as JIssue;
    expect(component.estimateText).toBe('');
  });
});
