import { SimpleChange } from '@angular/core';
import { of } from 'rxjs';
import { IssuePriority, IssueStatus, IssueType, JIssue } from '@trungk18/interface/issue';
import { IssueCardComponent } from './issue-card.component';

describe('IssueCardComponent due date', () => {
  const projectQuery: any = { users$: of([]) };
  const modalService: any = { create: vi.fn() };

  function createIssue(dueDate: string | undefined, status = IssueStatus.BACKLOG): JIssue {
    return {
      id: '1',
      title: 'Issue',
      type: IssueType.TASK,
      status,
      priority: IssuePriority.LOW,
      listPosition: 0,
      description: '',
      estimate: 0,
      timeSpent: 0,
      timeRemaining: 0,
      createdAt: '',
      updatedAt: '',
      reporterId: '',
      userIds: [],
      comments: [],
      projectId: '',
      dueDate
    };
  }

  function render(issue: JIssue) {
    const component = new IssueCardComponent(projectQuery, modalService);
    component.issue = issue;
    component.ngOnChanges({ issue: new SimpleChange(null, issue, true) });
    return component;
  }

  it('shows the due date of an issue', () => {
    expect(render(createIssue('2030-03-05')).dueDateLabel).toBe('Mar 5, 2030');
  });

  it('shows nothing for an issue without due date', () => {
    const component = render(createIssue(undefined));
    expect(component.dueDateLabel).toBe('');
    expect(component.isOverdue).toBe(false);
  });

  it('flags an overdue issue only', () => {
    expect(render(createIssue('2000-01-01')).isOverdue).toBe(true);
    expect(render(createIssue('2000-01-01', IssueStatus.DONE)).isOverdue).toBe(false);
    expect(render(createIssue('2999-01-01')).isOverdue).toBe(false);
  });
});
