import { IssuePriority, IssueStatus, IssueType, JIssue } from '@trungk18/interface/issue';

const MILLISECONDS_PER_DAY = 24 * 60 * 60 * 1000;

export class IssueUrgencyUtil {
  // How urgent an issue is, as a number to sort by: the higher, the more urgent.
  static score(issue: JIssue, now: Date): number {
    let score = 0;
    if (issue.status !== IssueStatus.DONE) {
      score += 1;
      if (issue.priority === IssuePriority.HIGHEST || issue.priority === IssuePriority.HIGH) {
        score += 2;
        if (issue.type === IssueType.BUG) {
          score += 2;
          if (issue.userIds.length === 0) {
            score += 3;
            if (IssueUrgencyUtil.daysSince(issue.updatedAt, now) > 7) {
              score += 5;
              score += IssueUrgencyUtil.missingEstimateScore(issue);
            }
          }
        }
      }
    }
    return score;
  }

  private static missingEstimateScore(issue: JIssue): number {
    return issue.estimate === 0 ? 4 : 0;
  }

  // Where the work on an issue stands, as one word for a badge.
  static progress(issue: JIssue): string {
    let progress = 'closed';
    if (issue.status !== IssueStatus.DONE) {
      progress = 'open';
      if (issue.userIds.length > 0) {
        progress = 'assigned';
        if (issue.timeSpent > 0) {
          progress = 'started';
          if (issue.estimate > 0) {
            progress = 'estimated';
            if (issue.timeSpent > issue.estimate) {
              progress = 'over';
            }
          }
        }
      }
    }
    return progress;
  }

  static daysSince(date: string, now: Date): number {
    return Math.floor((now.getTime() - new Date(date).getTime()) / MILLISECONDS_PER_DAY);
  }
}
