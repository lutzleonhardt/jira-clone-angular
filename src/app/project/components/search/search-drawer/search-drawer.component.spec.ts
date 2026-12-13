import { TestBed } from '@angular/core/testing';
import { JIssue } from '@trungk18/interface/issue';
import { ProjectQuery } from '@trungk18/project/state/project/project.query';
import { NzDrawerRef } from 'ng-zorro-antd/drawer';
import { NzModalService } from 'ng-zorro-antd/modal';
import { of } from 'rxjs';
import { SearchDrawerComponent } from './search-drawer.component';

describe('SearchDrawerComponent', () => {
  const issues = [{ id: '1', type: 'Task', title: 'Fix the login page', description: '' }] as JIssue[];

  function render(term: string) {
    TestBed.configureTestingModule({
      providers: [
        { provide: ProjectQuery, useValue: { issues$: of(issues) } },
        { provide: NzDrawerRef, useValue: {} },
        { provide: NzModalService, useValue: {} }
      ]
    });
    const fixture = TestBed.createComponent(SearchDrawerComponent);
    fixture.componentInstance.searchControl.setValue(term);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  it('highlights the term in the "Issues Result" list', () => {
    const el = render('login');
    expect(el.querySelector('.section-title').textContent).toContain('Issues Result');
    expect(el.querySelector('mark').textContent).toBe('login');
  });

  it('shows "Recent Issues" without highlighting', () => {
    const el = render('');
    expect(el.querySelector('.section-title').textContent).toContain('Recent Issues');
    expect(el.querySelector('mark')).toBeNull();
  });
});
