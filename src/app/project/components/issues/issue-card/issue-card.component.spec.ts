import { IssueCardComponent } from '@trungk18/project/components/issues/issue-card/issue-card.component';
import { IssuePriority, IssueStatus, IssueType, JIssue } from '@trungk18/interface/issue';

describe('IssueCardComponent', () => {
  let component: IssueCardComponent;

  const projectQuery: any = {};
  const nzModalService: any = { create: vi.fn() };
  const issue: JIssue = {
    id: '1',
    title: '',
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
    projectId: ''
  };

  beforeEach(() => {
    component = new IssueCardComponent(projectQuery, nzModalService);
  });

  it('should show the star of a starred issue outside Done', () => {
    component.issue = { ...issue, starred: true };
    expect(component.showStar).toBe(true);
  });
  it('should show no star for an issue without a star', () => {
    component.issue = { ...issue };
    expect(component.showStar).toBe(false);
  });
  it('should show no star for a starred issue in Done', () => {
    component.issue = { ...issue, starred: true, status: IssueStatus.DONE };
    expect(component.showStar).toBe(false);
  });
});
