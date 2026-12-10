import { Injectable } from '@angular/core';
import { Query } from '@datorama/akita';
import { FilterStore, FilterState } from './filter.store';

@Injectable({ providedIn: 'root' })
export class FilterQuery extends Query<FilterState> {
  any$ = this.select(
    ({ searchTerm, userIds, onlyMyIssue, ignoreResolved, overdue }) =>
      !!searchTerm || !!userIds?.length || onlyMyIssue || ignoreResolved || !!overdue
  );
  all$ = this.select();
  userIds$ = this.select('userIds');
  onlyMyIssue$ = this.select('onlyMyIssue');
  ignoreResolve$ = this.select('ignoreResolved');
  overdue$ = this.select('overdue');

  constructor(protected store: FilterStore) {
    super(store);
  }
}
