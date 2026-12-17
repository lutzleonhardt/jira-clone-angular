export interface TimeTracking {
  fillPercent: number;
  leftText: string;
  rightText: string;
}

type Hours = number | null | undefined;

const isSet = (value: Hours): value is number => typeof value === 'number' && Number.isFinite(value);

const hasEstimate = (value: Hours): value is number => isSet(value) && value > 0;

function toPercent(part: number, whole: number): number {
  if (whole <= 0) {
    return 0;
  }
  return Math.min(100, Math.max(0, (part / whole) * 100));
}

function getFillPercent(estimate: Hours, spent: number, timeRemaining: Hours): number {
  if (isSet(timeRemaining)) {
    return toPercent(spent, spent + Math.max(0, timeRemaining));
  }
  return hasEstimate(estimate) ? toPercent(spent, estimate) : 0;
}

function getRightText(estimate: Hours, timeRemaining: Hours): string {
  if (isSet(timeRemaining)) {
    return `${timeRemaining}h remaining`;
  }
  return hasEstimate(estimate) ? `${estimate}h estimated` : '';
}

export function getTimeTracking(estimate: Hours, timeSpent: Hours, timeRemaining: Hours): TimeTracking {
  const spent = isSet(timeSpent) && timeSpent > 0 ? timeSpent : 0;

  return {
    fillPercent: getFillPercent(estimate, spent, timeRemaining),
    leftText: spent > 0 ? `${spent}h logged` : 'No time logged',
    rightText: getRightText(estimate, timeRemaining)
  };
}
