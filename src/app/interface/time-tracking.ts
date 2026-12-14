export interface TimeTracking {
  fillPercent: number;
  leftText: string;
  rightText: string;
}

type Hours = number | null | undefined;

const isSet = (value: Hours): value is number => typeof value === 'number' && Number.isFinite(value);

function toPercent(part: number, whole: number): number {
  if (whole <= 0) {
    return 0;
  }
  return Math.min(100, Math.max(0, (part / whole) * 100));
}

export function getTimeTracking(estimate: Hours, timeSpent: Hours, timeRemaining: Hours): TimeTracking {
  const spent = isSet(timeSpent) && timeSpent > 0 ? timeSpent : 0;
  const hasRemaining = isSet(timeRemaining);
  const hasEstimate = isSet(estimate);

  let fillPercent = 0;
  if (hasRemaining) {
    fillPercent = toPercent(spent, spent + Math.max(0, timeRemaining));
  } else if (hasEstimate) {
    fillPercent = toPercent(spent, estimate);
  }

  let rightText = '';
  if (hasRemaining) {
    rightText = `${timeRemaining}h remaining`;
  } else if (hasEstimate) {
    rightText = `${estimate}h estimated`;
  }

  return {
    fillPercent,
    leftText: spent > 0 ? `${spent}h logged` : 'No time logged',
    rightText
  };
}
