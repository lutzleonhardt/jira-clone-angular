import { JIssue } from '@trungk18/interface/issue';
import { issueMatchesTerm } from './issue-search';

const issue = (title: string, description: string) => ({ title, description }) as JIssue;

describe('issueMatchesTerm', () => {
  it('does not match tag names or attributes of a description', () => {
    const i = issue('Task', '<p><strong>bold</strong> <a href="https://x.dev">link</a></p>');
    expect(issueMatchesTerm(i, 'strong')).toBe(false);
    expect(issueMatchesTerm(i, 'href')).toBe(false);
  });

  it('matches a phrase across formatted parts', () => {
    const i = issue('Task', 'Angular <strong>Jira</strong> clone');
    expect(issueMatchesTerm(i, 'Angular Jira clone')).toBe(true);
  });

  it('matches the title ignoring case and surrounding whitespace', () => {
    expect(issueMatchesTerm(issue('Fix Login Bug', ''), '  fix login ')).toBe(true);
  });

  it('matches the visible text of a description ignoring case and surrounding whitespace', () => {
    const i = issue('Task', '<p>Some <em>Visible</em> Text</p>');
    expect(issueMatchesTerm(i, '  visible TEXT ')).toBe(true);
  });

  it('handles a missing description', () => {
    expect(issueMatchesTerm(issue('Task', undefined), 'x')).toBe(false);
  });
});
