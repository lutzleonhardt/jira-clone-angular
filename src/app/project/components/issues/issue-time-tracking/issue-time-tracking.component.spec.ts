import { SimpleChange } from '@angular/core';
import { JIssue } from '@trungk18/interface/issue';
import { IssueTimeTrackingComponent } from './issue-time-tracking.component';

describe('IssueTimeTrackingComponent', () => {
  let component: IssueTimeTrackingComponent;

  function setIssue(fields: Partial<JIssue>) {
    component.issue = { id: '1', title: 't', ...fields } as JIssue;
    component.ngOnChanges();
  }

  beforeEach(() => {
    component = new IssueTimeTrackingComponent();
  });

  it('fills spent / (spent + remaining) with logged and remaining texts', () => {
    setIssue({ timeSpent: 2, timeRemaining: 6 });
    expect(component.tracking.fillPercent).toBe(25);
    expect(component.tracking.leftText).toBe('2h logged');
    expect(component.tracking.rightText).toBe('6h remaining');
  });

  it('shows the estimate on the right without remaining time', () => {
    setIssue({ timeSpent: 3, estimate: 6 });
    expect(component.tracking.fillPercent).toBe(50);
    expect(component.tracking.rightText).toBe('6h estimated');
  });

  it('shows "No time logged" without time spent', () => {
    setIssue({ estimate: 6 });
    expect(component.tracking.leftText).toBe('No time logged');
  });

  it('has an empty right side without remaining time and estimate', () => {
    setIssue({ timeSpent: 3 });
    expect(component.tracking.rightText).toBe('');
  });

  it('updates when the issue changes', () => {
    setIssue({ timeSpent: 1, timeRemaining: 1 });
    setIssue({ timeSpent: 3, timeRemaining: 1 });
    expect(component.tracking.leftText).toBe('3h logged');
    expect(component.tracking.fillPercent).toBe(75);
  });

  it('emits clicked on click', () => {
    const spy = vi.fn();
    component.clicked.subscribe(spy);
    component.onClick();
    expect(spy).toHaveBeenCalledTimes(1);
  });
});
