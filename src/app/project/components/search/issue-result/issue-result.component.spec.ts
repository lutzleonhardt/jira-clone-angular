import { TestBed } from '@angular/core/testing';
import { JIssue } from '@trungk18/interface/issue';
import { IssueResultComponent } from './issue-result.component';

describe('IssueResultComponent', () => {
  const issue = { id: '1', type: 'Task', title: 'Fix the Login <b>page</b>' } as JIssue;

  function render(term?: string) {
    const fixture = TestBed.createComponent(IssueResultComponent);
    fixture.componentInstance.issue = issue;
    fixture.componentInstance.term = term;
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  it('marks the parts of the title that match the term', () => {
    const marks = render(' login ').querySelectorAll('mark');
    expect(marks.length).toBe(1);
    expect(marks[0].textContent).toBe('Login');
  });

  it('shows the title unchanged without a term', () => {
    const el = render();
    expect(el.querySelector('mark')).toBeNull();
    expect(el.querySelector('.issue-title').textContent).toBe(issue.title);
  });
});
