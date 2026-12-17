import { getTimeTracking } from '@trungk18/interface/time-tracking';

describe('getTimeTracking', () => {
  it('fills by spent / (spent + remaining) and shows remaining', () => {
    const result = getTimeTracking(10, 3, 7);
    expect(result.fillPercent).toBe(30);
    expect(result.leftText).toBe('3h logged');
    expect(result.rightText).toBe('7h remaining');
  });

  it('fills by spent / estimate without remaining and shows estimated', () => {
    const result = getTimeTracking(8, 2, undefined);
    expect(result.fillPercent).toBe(25);
    expect(result.rightText).toBe('8h estimated');
  });

  it('caps the fill at 100 percent', () => {
    expect(getTimeTracking(4, 10, null).fillPercent).toBe(100);
  });

  it('has an empty right text without remaining and estimate', () => {
    const result = getTimeTracking(undefined, 5, null);
    expect(result.rightText).toBe('');
    expect(result.fillPercent).toBe(0);
  });

  it('shows "No time logged" without or with zero time spent', () => {
    expect(getTimeTracking(5, undefined, 5).leftText).toBe('No time logged');
    expect(getTimeTracking(5, 0, 5).leftText).toBe('No time logged');
  });

  it('counts a remaining time of 0 as a remaining time', () => {
    const result = getTimeTracking(5, 3, 0);
    expect(result.fillPercent).toBe(100);
    expect(result.rightText).toBe('0h remaining');
  });

  it('counts an estimate of 0 as no estimate without remaining time', () => {
    const result = getTimeTracking(0, 3, null);
    expect(result.rightText).toBe('');
    expect(result.fillPercent).toBe(0);
  });

  it('shows the remaining time over an estimate of 0', () => {
    expect(getTimeTracking(0, 3, 2).rightText).toBe('2h remaining');
  });

  it('never yields NaN or Infinity', () => {
    const values = [undefined, null, 0, 5];
    for (const e of values) {
      for (const s of values) {
        for (const r of values) {
          const { fillPercent } = getTimeTracking(e, s, r);
          expect(Number.isFinite(fillPercent)).toBe(true);
        }
      }
    }
    expect(getTimeTracking(0, 3, undefined).fillPercent).toBe(0);
    expect(getTimeTracking(undefined, 0, 0).fillPercent).toBe(0);
  });
});
