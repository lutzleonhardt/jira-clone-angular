import { IssuePriority, IssueStatus, IssueType, JIssue } from '@trungk18/interface/issue';
import { IssueDueDateComponent } from './issue-due-date.component';

describe('IssueDueDateComponent', () => {
  const updateIssue = vi.fn();
  const projectService: any = { updateIssue };

  function createIssue(dueDate?: string): JIssue {
    return {
      id: '1',
      title: 'Issue',
      type: IssueType.TASK,
      status: IssueStatus.BACKLOG,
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
    const component = new IssueDueDateComponent(projectService);
    component.issue = issue;
    component.ngOnChanges();
    return component;
  }

  beforeEach(() => updateIssue.mockClear());

  it('shows the due date of an issue', () => {
    const value = render(createIssue('2030-03-05')).value;
    expect(value.getFullYear()).toBe(2030);
    expect(value.getMonth()).toBe(2);
    expect(value.getDate()).toBe(5);
  });

  it('shows an empty picker without a due date', () => {
    expect(render(createIssue()).value).toBeNull();
  });

  it('updates the issue with the picked day', () => {
    const component = render(createIssue());
    component.onChange(new Date(2031, 0, 9));
    expect(updateIssue).toHaveBeenCalledWith(expect.objectContaining({ id: '1', dueDate: '2031-01-09' }));
  });

  it('clears the due date', () => {
    const component = render(createIssue('2030-03-05'));
    component.onChange(null);
    expect(updateIssue.mock.calls[0][0].dueDate).toBeUndefined();
    expect(component.value).toBeNull();
  });
});
