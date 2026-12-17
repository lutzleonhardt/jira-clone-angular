import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { UntypedFormControl, ReactiveFormsModule } from '@angular/forms';
import { JIssue } from '@trungk18/interface/issue';
import { ProjectService } from '@trungk18/project/state/project/project.service';

function isEmpty(value: unknown): boolean {
  return value == null || String(value).trim() === '';
}

// null: empty input; undefined: invalid input
export function parseHours(value: unknown): number | null | undefined {
  if (isEmpty(value)) {
    return null;
  }
  const hours = Number(value);
  return Number.isInteger(hours) && hours >= 0 ? hours : undefined;
}

@Component({
  selector: 'issue-estimate',
  templateUrl: './issue-estimate.component.html',
  styleUrls: ['./issue-estimate.component.scss'],
  imports: [ReactiveFormsModule]
})
export class IssueEstimateComponent implements OnChanges {
  @Input() issue: JIssue;
  estimateControl: UntypedFormControl;
  invalid = false;

  constructor(private _projectService: ProjectService) {}

  ngOnChanges(changes: SimpleChanges): void {
    const issueChange = changes.issue;
    if (issueChange.currentValue !== issueChange.previousValue) {
      this.estimateControl = new UntypedFormControl(this.issue.estimate ?? null);
      this.invalid = false;
    }
  }

  onBlur(input?: HTMLInputElement) {
    const estimate = input?.validity?.badInput ? undefined : parseHours(this.estimateControl.value);
    this.invalid = estimate === undefined;
    if (estimate === undefined) {
      return;
    }
    if (estimate === (this.issue.estimate ?? null)) {
      return;
    }
    this._projectService.updateIssue({
      ...this.issue,
      estimate
    });
  }
}
