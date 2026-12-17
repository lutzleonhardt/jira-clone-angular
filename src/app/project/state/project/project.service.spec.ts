import { ProjectService } from './project.service';
import { IssueStatus } from '@trungk18/interface/issue';

describe('ProjectService', () => {
  let service: ProjectService;

  const httpClient: any = {};
  const projectStore: any = {
    setLoading: vi.fn(),
    update: vi.fn()
  };

  beforeEach(() => {
    projectStore.update.mockClear();
    service = new ProjectService(
      httpClient,
      projectStore
    );
    service.baseUrl = '';
  });

  it('should be able to set loading ', () => {
    service.setLoading(true);
    expect(projectStore.setLoading).toHaveBeenCalledWith(true);
  });

  it('should store an issue saved as Done without a star', () => {
    const issue: any = { id: '1', status: IssueStatus.DONE, starred: true };
    service.updateIssue(issue);
    const update = projectStore.update.mock.calls[0][0];
    const state = update({ issues: [] });
    expect(state.issues[0].starred).toBe(false);
  });

  it('should keep the star of an issue saved in another column', () => {
    const issue: any = { id: '1', status: IssueStatus.BACKLOG, starred: true };
    service.updateIssue(issue);
    const state = projectStore.update.mock.calls[0][0]({ issues: [] });
    expect(state.issues[0].starred).toBe(true);
  });
});
