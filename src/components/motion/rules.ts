export const MAX_CARD_TILT = 8;
export function cardTilt(x: number, y: number) {
  const clamp = (value: number) => Math.min(1, Math.max(0, value));
  return { x: (0.5 - clamp(y)) * MAX_CARD_TILT * 2, y: (clamp(x) - 0.5) * MAX_CARD_TILT * 2 };
}
export const NAV_SCROLL_THRESHOLD = 40;
export function navigationScrollState(current: number, previous: number, open: boolean) {
  return { scrolled: current > NAV_SCROLL_THRESHOLD, hidden: !open && current > NAV_SCROLL_THRESHOLD && current - previous > 4 };
}
