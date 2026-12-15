import { getSugarLevel, formatGram } from '@/lib/sugar';

// 당류 신호등 배지 — 어디서든 product 하나만 넘기면 같은 기준으로 표시된다
export default function SugarBadge({ product, showGram = true, size = 'md' }) {
  const level = getSugarLevel(product);

  return (
    <span className={`sugar-badge tone-${level.tone} size-${size}`}>
      <span className="dot" aria-hidden="true" />
      {level.label}
      {showGram && <span className="gram">· 당류 {formatGram(product.sugar)}g</span>}
    </span>
  );
}
