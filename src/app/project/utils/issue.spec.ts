import { readFileSync } from 'node:fs';
import { IssueStatus } from '@trungk18/interface/issue';
import { IssueUtil } from './issue';

describe('IssueUtil.isOverdue', () => {
  const today = new Date(2021, 5, 15, 18, 30);

  it('is true for a past due date and status not Done', () => {
    expect(IssueUtil.isOverdue({ dueDate: '2021-06-14', status: IssueStatus.IN_PROGRESS }, today)).toBe(true);
  });

  it('is false for Done, today, future or missing due date', () => {
    expect(IssueUtil.isOverdue({ dueDate: '2021-06-14', status: IssueStatus.DONE }, today)).toBe(false);
    expect(IssueUtil.isOverdue({ dueDate: '2021-06-15', status: IssueStatus.BACKLOG }, today)).toBe(false);
    expect(IssueUtil.isOverdue({ dueDate: '2021-06-16', status: IssueStatus.BACKLOG }, today)).toBe(false);
    expect(IssueUtil.isOverdue({ status: IssueStatus.BACKLOG }, today)).toBe(false);
    expect(IssueUtil.isOverdue({ dueDate: '', status: IssueStatus.BACKLOG }, today)).toBe(false);
  });

  it('finds overdue and due-date-less issues in the seed data', () => {
    const project = JSON.parse(readFileSync('src/assets/data/project.json', 'utf8'));
    expect(project.issues.some((issue) => IssueUtil.isOverdue(issue))).toBe(true);
    expect(project.issues.some((issue) => !issue.dueDate)).toBe(true);
  });
});
