import {IssueDetailComponent} from '@trungk18/project/components/issues/issue-detail/issue-detail.component';
import {IssuePriority, IssueStatus, IssueType} from '@trungk18/interface/issue';

describe('IssueDetailComponent', () => {
  let component: IssueDetailComponent;

  const projectQuery: any = {

  };
  const nzModalService: any = {
    create: vi.fn()
  };
  const projectService: any = {
    updateIssue: vi.fn()
  };
  beforeEach(() => {
    projectService.updateIssue.mockClear();
    component = new IssueDetailComponent(
      projectQuery,
      nzModalService,
      projectService
    );
    component.issue = {
      id: '',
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
  });

  it('should be able to open Delete Issue Modal', () => {
    component.openDeleteIssueModal();
    expect(nzModalService.create).toHaveBeenCalled();
  });
  it('should be able to close Modal', () => {
    vi.spyOn(component.onClosed, 'emit');
    component.closeModal();
    expect(component.onClosed.emit).toHaveBeenCalled();
  });
  it('should give an issue without a star its star', () => {
    component.toggleStar();
    expect(projectService.updateIssue).toHaveBeenCalledWith(expect.objectContaining({ starred: true }));
  });
  it('should take the star away from an issue with a star', () => {
    component.issue.starred = true;
    component.toggleStar();
    expect(projectService.updateIssue).toHaveBeenCalledWith(expect.objectContaining({ starred: false }));
  });
  it('should show the star state of the issue', () => {
    expect(component.isStarred).toBe(false);
    component.issue.starred = true;
    expect(component.isStarred).toBe(true);
  });
  it('should offer the star button except for a Done issue', () => {
    expect(component.canStar).toBe(true);
    component.issue.status = IssueStatus.DONE;
    expect(component.canStar).toBe(false);
  });
  it('should be able to open Issue Page', () => {
    vi.spyOn(component.onOpenIssue, 'emit');
    component.openIssuePage();
    expect(component.onOpenIssue.emit).toHaveBeenCalled();
  });
});
