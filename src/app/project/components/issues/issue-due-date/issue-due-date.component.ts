import { Component, Input, OnChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzDatePickerModule } from 'ng-zorro-antd/date-picker';
import { JIssue } from '@trungk18/interface/issue';
import { ProjectService } from '@trungk18/project/state/project/project.service';
import { DateUtil } from '@trungk18/project/utils/date';
import { IssueUtil } from '@trungk18/project/utils/issue';

@Component({
  selector: 'issue-due-date',
  templateUrl: './issue-due-date.component.html',
  styleUrls: ['./issue-due-date.component.scss'],
  imports: [FormsModule, NzDatePickerModule]
})
export class IssueDueDateComponent implements OnChanges {
  @Input() issue: JIssue;

  value: Date | null = null;
  isOverdue = false;

  constructor(private _projectService: ProjectService) {}

  ngOnChanges(): void {
    this.value = this.issue?.dueDate ? DateUtil.parseDay(this.issue.dueDate) : null;
    this.isOverdue = !!this.issue && IssueUtil.isOverdue(this.issue);
  }

  onChange(date: Date | null) {
    this.value = date;
    this._projectService.updateIssue({
      ...this.issue,
      dueDate: date ? DateUtil.formatDay(date) : undefined
    });
  }
}
