// 당류 판정 규칙 — 식약처 「식품등의 표시기준」 영양강조표시 기준을 따른다.
//   무당: 100g(ml)당 당류 0.5g 미만
//   저당: 고체 100g당 5g 미만 / 액체 100ml당 2.5g 미만
// 기준을 넘으면 "당 줄임"으로 정직하게 표시한다.

export const DAILY_SUGAR_GOAL = 25; // WHO 조건부 권고: 유리당 하루 총열량 5% 미만 ≈ 25g

export function sugarPer100(product) {
  if (!product.serving) return 0;
  return (product.sugar / product.serving) * 100;
}

export function getSugarLevel(product) {
  const per100 = sugarPer100(product);
  const lowLimit = product.unit === 'ml' ? 2.5 : 5;

  if (per100 < 0.5) return { key: 'zero', label: '무당', tone: 'green' };
  if (per100 < lowLimit) return { key: 'low', label: '저당', tone: 'mint' };
  return { key: 'reduced', label: '당 줄임', tone: 'orange' };
}

// 1회 제공량이 하루 목표(25g)의 몇 %인지
export function goalPercent(grams) {
  return Math.round((grams / DAILY_SUGAR_GOAL) * 100);
}

export function formatPrice(price) {
  return `${price.toLocaleString('ko-KR')}원`;
}

export function formatGram(g) {
  // 0.25 → 0.3, 15 → 15
  return Number.isInteger(g) ? String(g) : g.toFixed(1);
}
