import { IssuePriority, IssueStatus, IssueType, JIssue } from '@trungk18/interface/issue';
import { IssuePriorityIcon } from '@trungk18/interface/issue-priority-icon';
import { DateUtil } from './date';

export class IssueUtil {
  // Overdue: due day lies before today (compared by day) and the issue is not Done.
  static isOverdue(issue: Pick<JIssue, 'dueDate' | 'status'>, today: Date = new Date()): boolean {
    if (!issue?.dueDate || issue.status === IssueStatus.DONE) {
      return false;
    }
    return issue.dueDate < DateUtil.formatDay(today);
  }

  static getIssueTypeIcon(issueType: IssueType): string {
    return issueType?.toLowerCase();
  }

  static getIssuePriorityIcon(issuePriority: IssuePriority): IssuePriorityIcon {
    return new IssuePriorityIcon(issuePriority);
  }

  static getRandomId(): string {
    return `${Math.ceil(Math.random() * 8000)}`;
  }

  static searchString(str: string, searchString: string): boolean {
    str = str ?? '';
    searchString = searchString ?? '';
    return str.trim().toLowerCase().includes(searchString.trim().toLowerCase());
  }
}
