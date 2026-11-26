import { Component, ViewEncapsulation, AfterViewInit, ChangeDetectorRef } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProjectQuery } from './project/state/project/project.query';
import { ProjectService } from './project/state/project/project.service';
import { AsyncPipe } from '@angular/common';
import { SnowComponent } from './core/snow/snow.component';
import { NzSpinComponent } from 'ng-zorro-antd/spin';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss'],
    encapsulation: ViewEncapsulation.None,
    imports: [NzSpinComponent, RouterOutlet, SnowComponent, AsyncPipe]
})
export class AppComponent implements AfterViewInit {
  constructor(
    public projectQuery: ProjectQuery,
    private _cdr: ChangeDetectorRef,
    private _projectService: ProjectService
  ) {
    this._projectService.setLoading(true);
  }

  ngAfterViewInit() {
    this._cdr.detectChanges();
  }
}
