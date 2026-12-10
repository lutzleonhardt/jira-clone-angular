import { DateUtil } from './date';

describe('DateUtil day helpers', () => {
  it('round-trips a yyyy-MM-dd string', () => {
    for (const day of ['2020-01-01', '2024-02-29', '2021-03-28', '2021-10-31', '2099-12-31']) {
      expect(DateUtil.formatDay(DateUtil.parseDay(day))).toBe(day);
    }
  });

  it('parses to local midnight of that day', () => {
    const date = DateUtil.parseDay('2021-05-06');
    expect([date.getFullYear(), date.getMonth(), date.getDate(), date.getHours()]).toEqual([2021, 4, 6, 0]);
  });
});
