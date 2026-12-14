import { IssuePriority, IssueStatus, IssueType, JIssue } from '@trungk18/interface/issue';
import { IssueUrgencyUtil } from '@trungk18/project/utils/issue-urgency';

describe('IssueUrgencyUtil', () => {
  const now = new Date('2026-12-14T12:00:00.000Z');

  const issueWith = (changes: Partial<JIssue>): JIssue => ({
    id: '1',
    title: 'An issue',
    type: IssueType.BUG,
    status: IssueStatus.BACKLOG,
    priority: IssuePriority.HIGHEST,
    listPosition: 1,
    description: '',
    estimate: 3,
    timeSpent: 0,
    timeRemaining: 3,
    createdAt: '2026-11-01T12:00:00.000Z',
    updatedAt: '2026-12-01T12:00:00.000Z',
    reporterId: 'reporter',
    userIds: [],
    comments: [],
    projectId: 'project',
    ...changes
  });

  describe('score', () => {
    it('is 0 for an issue that is done', () => {
      expect(IssueUrgencyUtil.score(issueWith({ status: IssueStatus.DONE }), now)).toEqual(0);
    });

    it('is 1 for an open issue of low priority', () => {
      expect(IssueUrgencyUtil.score(issueWith({ priority: IssuePriority.LOW }), now)).toEqual(1);
    });

    it('is 3 for an open story of high priority', () => {
      const issue = issueWith({ type: IssueType.STORY, priority: IssuePriority.HIGH });
      expect(IssueUrgencyUtil.score(issue, now)).toEqual(3);
    });

    it('is 5 for an assigned bug of high priority', () => {
      expect(IssueUrgencyUtil.score(issueWith({ userIds: ['user'] }), now)).toEqual(5);
    });

    it('is 8 for an unassigned bug of high priority that was updated this week', () => {
      const issue = issueWith({ updatedAt: '2026-12-10T12:00:00.000Z' });
      expect(IssueUrgencyUtil.score(issue, now)).toEqual(8);
    });

    it('is 13 for an unassigned bug of high priority that nobody updated for more than a week', () => {
      expect(IssueUrgencyUtil.score(issueWith({}), now)).toEqual(13);
    });

    it('is 17 for such a bug that has no estimate', () => {
      expect(IssueUrgencyUtil.score(issueWith({ estimate: 0 }), now)).toEqual(17);
    });
  });

  describe('progress', () => {
    it('is closed for an issue that is done', () => {
      expect(IssueUrgencyUtil.progress(issueWith({ status: IssueStatus.DONE }))).toEqual('closed');
    });

    it('is open for an issue nobody works on', () => {
      expect(IssueUrgencyUtil.progress(issueWith({}))).toEqual('open');
    });

    it('is started for an assigned issue with time spent and no estimate', () => {
      const issue = issueWith({ userIds: ['user'], timeSpent: 2, estimate: 0 });
      expect(IssueUrgencyUtil.progress(issue)).toEqual('started');
    });

    it('is over for an issue with more time spent than estimated', () => {
      const issue = issueWith({ userIds: ['user'], timeSpent: 5, estimate: 3 });
      expect(IssueUrgencyUtil.progress(issue)).toEqual('over');
    });
  });
});
