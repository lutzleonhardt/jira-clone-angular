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

  it('shows the time remaining as hours remaining', () => {
    component.issue = { timeRemaining: 3 } as JIssue;
    expect(component.remainingText).toBe('3h remaining');
  });

  it('shows a time remaining of 0', () => {
    component.issue = { timeRemaining: 0 } as JIssue;
    expect(component.remainingText).toBe('0h remaining');
  });

  it('shows no remaining text without a time remaining and keeps the estimate', () => {
    component.issue = { estimate: 5, timeRemaining: undefined } as JIssue;
    expect(component.remainingText).toBe('');
    expect(component.estimateText).toBe('5h');
    component.issue = { timeRemaining: null } as JIssue;
    expect(component.remainingText).toBe('');
  });
});
