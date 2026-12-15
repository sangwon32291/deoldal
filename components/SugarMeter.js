import { DAILY_SUGAR_GOAL, goalPercent, formatGram } from '@/lib/sugar';

// 당류 미터 — 이번 주문(또는 상품 1개)의 당류가 하루 목표 25g의 몇 %인지 막대로 보여 준다
export default function SugarMeter({ grams, title = '이번 주문 당류' }) {
  const percent = goalPercent(grams);
  const tone = percent >= 100 ? 'over' : percent >= 60 ? 'warn' : 'ok';

  return (
    <div className={`sugar-meter ${tone}`}>
      <div className="meter-head">
        <span>{title}</span>
        <b>
          {formatGram(grams)}g <small>/ {DAILY_SUGAR_GOAL}g</small>
        </b>
      </div>
      <div className="meter-track" aria-label={`하루 목표의 ${percent}%`}>
        <div className="meter-fill" style={{ width: `${Math.min(percent, 100)}%` }} />
      </div>
      <p className="meter-note">
        {percent >= 100
          ? `하루 목표(${DAILY_SUGAR_GOAL}g)를 넘었어요. 나눠 드시는 걸 권해요.`
          : `하루 목표의 ${percent}% — WHO 권고(25g) 기준 참고치예요.`}
      </p>
    </div>
  );
}
