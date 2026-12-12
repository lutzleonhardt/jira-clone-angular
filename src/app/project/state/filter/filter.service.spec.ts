import { FilterQuery } from './filter.query';
import { FilterService } from './filter.service';
import { FilterStore } from './filter.store';

describe('overdue filter state', () => {
  let store: FilterStore;
  let query: FilterQuery;
  let service: FilterService;

  beforeEach(() => {
    store = new FilterStore();
    query = new FilterQuery(store);
    service = new FilterService(store);
  });

  it('is inactive initially and toggles', () => {
    expect(store.getValue().overdue).toBe(false);
    service.toggleOverdue();
    expect(store.getValue().overdue).toBe(true);
    service.toggleOverdue();
    expect(store.getValue().overdue).toBe(false);
  });

  it('shows Clear all while only overdue is active and resetAll clears it', () => {
    let any = false;
    query.any$.subscribe((v) => (any = v));
    expect(any).toBe(false);
    service.toggleOverdue();
    expect(any).toBe(true);
    service.resetAll();
    expect(store.getValue().overdue).toBe(false);
    expect(any).toBe(false);
  });
});
