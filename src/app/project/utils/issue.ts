import { IssuePriority, IssueType } from '@trungk18/interface/issue';
import { IssuePriorityIcon } from '@trungk18/interface/issue-priority-icon';

export class IssueUtil {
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

  static highlight(text: string, term: string): string {
    const source = text ?? '';
    const trimmed = (term ?? '').trim();
    if (!trimmed) {
      return IssueUtil.escapeHtml(source);
    }
    const regex = new RegExp(trimmed.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
    let result = '';
    let last = 0;
    let match: RegExpExecArray | null;
    while ((match = regex.exec(source))) {
      result += IssueUtil.escapeHtml(source.slice(last, match.index));
      result += `<mark>${IssueUtil.escapeHtml(match[0])}</mark>`;
      last = match.index + match[0].length;
    }
    return result + IssueUtil.escapeHtml(source.slice(last));
  }

  private static escapeHtml(value: string): string {
    return value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
}
