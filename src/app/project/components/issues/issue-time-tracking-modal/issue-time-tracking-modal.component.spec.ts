import { JIssue } from '@trungk18/interface/issue';
import { IssueTimeTrackingModalComponent } from './issue-time-tracking-modal.component';

describe('IssueTimeTrackingModalComponent', () => {
  let component: IssueTimeTrackingModalComponent;
  const modalRef: any = { close: vi.fn() };
  const projectService: any = { updateIssue: vi.fn() };

  function create(issue: Partial<JIssue>) {
    component = new IssueTimeTrackingModalComponent(modalRef, projectService, { issue: { id: '1', ...issue } as JIssue });
  }

  beforeEach(() => {
    modalRef.close.mockClear();
    projectService.updateIssue.mockClear();
  });

  it('is prefilled from the issue', () => {
    create({ timeSpent: 3, timeRemaining: 4 });
    expect(component.spentControl.value).toBe(3);
    expect(component.remainingControl.value).toBe(4);
  });

  it('is empty where the issue has no values', () => {
    create({});
    expect(component.spentControl.value).toBeNull();
    expect(component.remainingControl.value).toBeNull();
  });

  it('saves valid values and closes', () => {
    create({});
    component.spentControl.setValue(2);
    component.remainingControl.setValue(0);
    component.done();
    expect(projectService.updateIssue).toHaveBeenCalledWith(expect.objectContaining({ id: '1', timeSpent: 2, timeRemaining: 0 }));
    expect(modalRef.close).toHaveBeenCalled();
  });

  it('saves both as empty', () => {
    create({ timeSpent: 3, timeRemaining: 4 });
    component.spentControl.setValue(null);
    component.remainingControl.setValue('');
    component.done();
    expect(projectService.updateIssue).toHaveBeenCalledWith(expect.objectContaining({ timeSpent: null, timeRemaining: null }));
  });

  it.each([-1, 1.5, 'abc'])('blocks the save for %s in time spent', (value) => {
    create({});
    component.spentControl.setValue(value);
    component.done();
    expect(projectService.updateIssue).not.toHaveBeenCalled();
    expect(modalRef.close).not.toHaveBeenCalled();
    expect(component.spentInvalid).toBe(true);
    expect(component.remainingInvalid).toBe(false);
  });

  it.each([-1, 1.5, 'abc'])('blocks the save for %s in time remaining', (value) => {
    create({});
    component.remainingControl.setValue(value);
    component.done();
    expect(projectService.updateIssue).not.toHaveBeenCalled();
    expect(component.remainingInvalid).toBe(true);
  });

  it('blocks the save when the browser reports unparsable text', () => {
    create({});
    component.done({ validity: { badInput: true } } as HTMLInputElement);
    expect(projectService.updateIssue).not.toHaveBeenCalled();
    expect(component.spentInvalid).toBe(true);
  });

  it('closes without saving on cancel', () => {
    create({});
    component.closeModal();
    expect(modalRef.close).toHaveBeenCalled();
    expect(projectService.updateIssue).not.toHaveBeenCalled();
  });
});
