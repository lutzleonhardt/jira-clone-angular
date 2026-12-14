import { IssuePriority, IssueType } from '@trungk18/interface/issue';
import { IssuePriorityIcon } from '@trungk18/interface/issue-priority-icon';

const BLOCK_SELECTOR = 'p, div, li, br, h1, h2, h3, h4, h5, h6, blockquote, pre, tr';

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

  static getDescriptionText(html: string | null | undefined): string {
    if (!html) {
      return '';
    }
    // DOMParser builds an inert document: scripts do not run and resources do not load.
    const doc = new DOMParser().parseFromString(html, 'text/html');
    doc.querySelectorAll('script, style').forEach((el) => el.remove());
    doc.querySelectorAll(BLOCK_SELECTOR).forEach((el) => el.after(' '));
    return (doc.body.textContent ?? '').replace(/\u00a0/g, ' ').trim();
  }

  static searchString(str: string, searchString: string): boolean {
    str = str ?? '';
    searchString = searchString ?? '';
    return str.trim().toLowerCase().includes(searchString.trim().toLowerCase());
  }
}
