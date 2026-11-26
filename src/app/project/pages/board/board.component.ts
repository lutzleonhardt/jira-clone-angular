import { Component } from '@angular/core';
import { BoardDndComponent } from '../../components/board/board-dnd/board-dnd.component';
import { BoardFilterComponent } from '../../components/board/board-filter/board-filter.component';
import { NzIconDirective } from 'ng-zorro-antd/icon';
import { ButtonComponent } from '../../../jira-control/button/button.component';
import { BreadcrumbsComponent } from '../../../jira-control/breadcrumbs/breadcrumbs.component';

@Component({
    selector: 'board',
    templateUrl: './board.component.html',
    styleUrls: ['./board.component.scss'],
    imports: [BreadcrumbsComponent, ButtonComponent, NzIconDirective, BoardFilterComponent, BoardDndComponent]
})
export class BoardComponent {
  breadcrumbs: string[] = ['Projects', 'Angular Jira Clone', 'Kanban Board'];
}
