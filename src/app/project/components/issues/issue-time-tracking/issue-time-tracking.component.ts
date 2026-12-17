import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { JIssue } from '@trungk18/interface/issue';
import { getTimeTracking, TimeTracking } from '@trungk18/interface/time-tracking';

@Component({
  selector: 'issue-time-tracking',
  templateUrl: './issue-time-tracking.component.html',
  styleUrls: ['./issue-time-tracking.component.scss']
})
export class IssueTimeTrackingComponent implements OnChanges {
  @Input() issue: JIssue;
  @Output() clicked = new EventEmitter<void>();
  tracking: TimeTracking = getTimeTracking(null, null, null);

  ngOnChanges(): void {
    this.tracking = getTimeTracking(this.issue?.estimate, this.issue?.timeSpent, this.issue?.timeRemaining);
  }

  onClick() {
    this.clicked.emit();
  }
}
