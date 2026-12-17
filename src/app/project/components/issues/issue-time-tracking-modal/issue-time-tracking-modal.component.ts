import { Component, Inject } from '@angular/core';
import { UntypedFormControl, ReactiveFormsModule } from '@angular/forms';
import { NzModalRef, NZ_MODAL_DATA } from 'ng-zorro-antd/modal';
import { JIssue } from '@trungk18/interface/issue';
import { ProjectService } from '@trungk18/project/state/project/project.service';
import { ButtonComponent } from '../../../../jira-control/button/button.component';
import { parseHours } from '../issue-estimate/issue-estimate.component';

function parseField(control: UntypedFormControl, input?: HTMLInputElement): number | null | undefined {
  return input?.validity?.badInput ? undefined : parseHours(control.value);
}

@Component({
  selector: 'issue-time-tracking-modal',
  templateUrl: './issue-time-tracking-modal.component.html',
  styleUrls: ['./issue-time-tracking-modal.component.scss'],
  imports: [ReactiveFormsModule, ButtonComponent]
})
export class IssueTimeTrackingModalComponent {
  issue: JIssue;
  spentControl: UntypedFormControl;
  remainingControl: UntypedFormControl;
  spentInvalid = false;
  remainingInvalid = false;

  constructor(
    private _modalRef: NzModalRef,
    private _projectService: ProjectService,
    @Inject(NZ_MODAL_DATA) modalData: { issue: JIssue }
  ) {
    this.issue = modalData.issue;
    this.spentControl = new UntypedFormControl(this.issue.timeSpent ?? null);
    this.remainingControl = new UntypedFormControl(this.issue.timeRemaining ?? null);
  }

  done(spentInput?: HTMLInputElement, remainingInput?: HTMLInputElement) {
    const timeSpent = parseField(this.spentControl, spentInput);
    const timeRemaining = parseField(this.remainingControl, remainingInput);
    this.spentInvalid = timeSpent === undefined;
    this.remainingInvalid = timeRemaining === undefined;
    if (this.spentInvalid || this.remainingInvalid) {
      return;
    }
    this._projectService.updateIssue({
      ...this.issue,
      timeSpent,
      timeRemaining
    });
    this._modalRef.close();
  }

  closeModal() {
    this._modalRef.close();
  }
}
