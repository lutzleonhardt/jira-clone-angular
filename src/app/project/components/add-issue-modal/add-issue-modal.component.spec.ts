import { AddIssueModalComponent } from '@trungk18/project/components/add-issue-modal/add-issue-modal.component';

describe('AddIssueModalComponent', () => {
  let component: AddIssueModalComponent;

  const formBuilder: any = {
    group: vi.fn().mockReturnValue({
      invalid: false,
      getRawValue: vi.fn().mockReturnValue({ title: 'a' })
    }),
  };
  const nzModalRef: any = {
    close: vi.fn()
  };
  const projectService: any = {
    updateIssue: vi.fn()
  };
  const projectQuery: any = {};

  beforeEach(() => {
    component = new AddIssueModalComponent(
      formBuilder,
      nzModalRef,
      projectService,
      projectQuery
    );
  });

  it('should be able to initForm', () => {
    component.initForm();
    expect(formBuilder.group).toHaveBeenCalled();
  });
  it('should create the issue with the picked day as due date', () => {
    formBuilder.group().getRawValue.mockReturnValueOnce({ title: 'a', dueDate: new Date(2026, 4, 7) });
    projectService.updateIssue.mockClear();
    component.initForm();
    component.submitForm();
    expect(projectService.updateIssue.mock.calls[0][0].dueDate).toBe('2026-05-07');
  });
  it('should create the issue without due date when none is picked', () => {
    formBuilder.group().getRawValue.mockReturnValueOnce({ title: 'a', dueDate: null });
    projectService.updateIssue.mockClear();
    component.initForm();
    component.submitForm();
    expect('dueDate' in projectService.updateIssue.mock.calls[0][0]).toBe(false);
  });
  it('should be able to submit Form', () => {
    component.initForm();
    component.submitForm();
    expect(projectService.updateIssue).toHaveBeenCalled();
    expect(formBuilder.group).toHaveBeenCalled();
  });
});
