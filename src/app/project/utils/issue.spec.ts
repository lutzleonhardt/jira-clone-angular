import { IssueUtil } from './issue';

describe('IssueUtil.getDescriptionText', () => {
  it('removes tag names and attributes', () => {
    const text = IssueUtil.getDescriptionText('<p><strong>bold</strong> and <a href="https://x.dev">link</a></p>');
    expect(text).toBe('bold and link');
    expect(text).not.toContain('strong');
    expect(text).not.toContain('href');
  });

  it('keeps the text of formatted parts', () => {
    expect(IssueUtil.getDescriptionText('Angular <strong>Jira</strong> clone')).toBe('Angular Jira clone');
  });

  it('returns an empty string for null, undefined and empty input', () => {
    expect(IssueUtil.getDescriptionText(null)).toBe('');
    expect(IssueUtil.getDescriptionText(undefined)).toBe('');
    expect(IssueUtil.getDescriptionText('')).toBe('');
  });

  it('decodes entities', () => {
    expect(IssueUtil.getDescriptionText('<p>a &amp; b&nbsp;c &lt;d&gt;</p>')).toBe('a & b c <d>');
  });

  it('separates the text of adjacent blocks', () => {
    expect(IssueUtil.getDescriptionText('<ul><li>QA.</li><li>More</li></ul>')).toBe('QA. More');
  });

  it('does not execute scripts or handlers and drops script content', () => {
    const w = window as unknown as { pwned?: boolean };
    const text = IssueUtil.getDescriptionText(
      '<p>safe</p><script>window.pwned = true</script><img src="x" onerror="window.pwned = true">'
    );
    expect(w.pwned).toBeUndefined();
    expect(text).toBe('safe');
  });
});
