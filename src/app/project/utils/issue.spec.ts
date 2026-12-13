import { describe, expect, it } from 'vitest';
import { IssueUtil } from './issue';

describe('IssueUtil.highlight', () => {
  it('marks a match in other letter case and keeps the case of the text', () => {
    expect(IssueUtil.highlight('Fix Login bug', 'login')).toBe('Fix <mark>Login</mark> bug');
  });

  it('ignores whitespace around the term', () => {
    expect(IssueUtil.highlight('Fix Login bug', '  login ')).toBe(IssueUtil.highlight('Fix Login bug', 'login'));
  });

  it('highlights nothing for an empty, blank, null or undefined term', () => {
    for (const term of ['', '   ', null, undefined]) {
      expect(IssueUtil.highlight('Fix Login bug', term as string)).toBe('Fix Login bug');
    }
  });

  it('returns an empty string for a missing text', () => {
    expect(IssueUtil.highlight(null as unknown as string, 'a')).toBe('');
    expect(IssueUtil.highlight(undefined as unknown as string, 'a')).toBe('');
  });

  it('highlights every occurrence', () => {
    expect(IssueUtil.highlight('abc ABC aBc', 'abc')).toBe('<mark>abc</mark> <mark>ABC</mark> <mark>aBc</mark>');
  });

  it('matches regex characters literally', () => {
    expect(IssueUtil.highlight('a.b axb', 'a.b')).toBe('<mark>a.b</mark> axb');
  });

  it('escapes HTML of the text', () => {
    expect(IssueUtil.highlight('<b>x</b> & y', 'x')).toBe('&lt;b&gt;<mark>x</mark>&lt;/b&gt; &amp; y');
  });

  it('finds a text whenever searchString does', () => {
    expect(IssueUtil.searchString('Hello World', ' WORLD ')).toBe(true);
    expect(IssueUtil.highlight('Hello World', ' WORLD ')).toContain('<mark>');
  });
});
