import { Injectable } from '@angular/core';
import { Query } from '@datorama/akita';
import { FilterStore, FilterState } from './filter.store';

@Injectable({ providedIn: 'root' })
export class FilterQuery extends Query<FilterState> {
  any$ = this.select(
    ({ searchTerm, userIds, onlyMyIssue, ignoreResolved, recentlyUpdated }) =>
      !!searchTerm || !!userIds?.length || onlyMyIssue || ignoreResolved || recentlyUpdated
  );
  all$ = this.select();
  userIds$ = this.select('userIds');
  onlyMyIssue$ = this.select('onlyMyIssue');
  ignoreResolve$ = this.select('ignoreResolved');
  recentlyUpdated$ = this.select('recentlyUpdated');

  constructor(protected store: FilterStore) {
    super(store);
  }
}
