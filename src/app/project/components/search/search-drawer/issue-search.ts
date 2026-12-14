import { JIssue } from '@trungk18/interface/issue';
import { IssueUtil } from '@trungk18/project/utils/issue';

export function issueMatchesTerm(issue: JIssue, term: string): boolean {
  const foundInTitle = IssueUtil.searchString(issue.title, term);
  const foundInDescription = IssueUtil.searchString(IssueUtil.getDescriptionText(issue.description), term);
  return foundInTitle || foundInDescription;
}
