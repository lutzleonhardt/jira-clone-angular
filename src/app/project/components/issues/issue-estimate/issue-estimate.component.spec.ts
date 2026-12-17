import { SimpleChange } from '@angular/core';
import { JIssue } from '@trungk18/interface/issue';
import { IssueEstimateComponent, parseHours } from './issue-estimate.component';

describe('IssueEstimateComponent', () => {
  let component: IssueEstimateComponent;
  const projectService: any = { updateIssue: vi.fn() };

  function setIssue(estimate: number | null) {
    component.issue = { id: '1', title: 't', estimate } as JIssue;
    component.ngOnChanges({
      issue: new SimpleChange(null, component.issue, true)
    });
  }

  beforeEach(() => {
    projectService.updateIssue.mockClear();
    component = new IssueEstimateComponent(projectService);
  });

  it('shows the estimate of the issue', () => {
    setIssue(5);
    expect(component.estimateControl.value).toBe(5);
  });

  it('is empty without an estimate', () => {
    setIssue(null);
    expect(component.estimateControl.value).toBeNull();
  });

  it('saves a valid whole number on blur', () => {
    setIssue(5);
    component.estimateControl.setValue(8);
    component.onBlur();
    expect(projectService.updateIssue).toHaveBeenCalledWith(expect.objectContaining({ id: '1', estimate: 8 }));
  });

  it('does not save an unchanged number', () => {
    setIssue(5);
    component.onBlur();
    expect(projectService.updateIssue).not.toHaveBeenCalled();
  });

  it('does not save an empty field on an issue without estimate', () => {
    setIssue(null);
    component.onBlur();
    expect(projectService.updateIssue).not.toHaveBeenCalled();
  });

  it('does not save an empty field on an issue whose estimate is undefined', () => {
    component.issue = { id: '1', title: 't' } as JIssue;
    component.ngOnChanges({ issue: new SimpleChange(null, component.issue, true) });
    component.onBlur();
    expect(projectService.updateIssue).not.toHaveBeenCalled();
  });

  it('saves 0', () => {
    setIssue(5);
    component.estimateControl.setValue(0);
    component.onBlur();
    expect(projectService.updateIssue).toHaveBeenCalledWith(expect.objectContaining({ estimate: 0 }));
  });

  it('saves an empty estimate on blur', () => {
    setIssue(5);
    component.estimateControl.setValue(null);
    component.onBlur();
    expect(projectService.updateIssue).toHaveBeenCalledWith(expect.objectContaining({ estimate: null }));
  });

  it.each([-1, 1.5, 'abc'])('does not save %s, keeps it and marks the field', (value) => {
    setIssue(5);
    component.estimateControl.setValue(value);
    component.onBlur();
    expect(projectService.updateIssue).not.toHaveBeenCalled();
    expect(component.estimateControl.value).toBe(value);
    expect(component.invalid).toBe(true);
  });

  it('does not save and keeps the mark when unparsable text is in the input', () => {
    setIssue(5);
    component.estimateControl.setValue(null);
    component.onBlur({ validity: { badInput: true } } as HTMLInputElement);
    component.onBlur({ validity: { badInput: true } } as HTMLInputElement);
    expect(projectService.updateIssue).not.toHaveBeenCalled();
    expect(component.invalid).toBe(true);
  });

  it('clears the mark and saves after a valid value', () => {
    setIssue(5);
    component.estimateControl.setValue(-1);
    component.onBlur();
    component.estimateControl.setValue(4);
    component.onBlur();
    expect(component.invalid).toBe(false);
    expect(projectService.updateIssue).toHaveBeenCalledWith(expect.objectContaining({ estimate: 4 }));
  });

  it('clears the mark and saves an empty estimate after an empty value', () => {
    setIssue(5);
    component.estimateControl.setValue(1.5);
    component.onBlur();
    component.estimateControl.setValue(null);
    component.onBlur();
    expect(component.invalid).toBe(false);
    expect(projectService.updateIssue).toHaveBeenCalledWith(expect.objectContaining({ estimate: null }));
  });

  it('clears the mark when the issue changes', () => {
    setIssue(5);
    component.estimateControl.setValue(-1);
    component.onBlur();
    setIssue(6);
    expect(component.invalid).toBe(false);
  });

  it('never marks a valid value', () => {
    setIssue(5);
    component.estimateControl.setValue(0);
    component.onBlur();
    expect(component.invalid).toBe(false);
  });
});

describe('parseHours', () => {
  it('parses empty, valid and invalid values', () => {
    expect(parseHours('')).toBeNull();
    expect(parseHours('3')).toBe(3);
    expect(parseHours('-2')).toBeUndefined();
    expect(parseHours('1.2')).toBeUndefined();
  });
});
