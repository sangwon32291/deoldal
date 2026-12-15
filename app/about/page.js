import Link from 'next/link';
import SugarBadge from '@/components/SugarBadge';

export const metadata = {
  title: '저당 기준',
};

const rules = [
  {
    sample: { sugar: 0.2, serving: 50, unit: 'g' },
    name: '무당',
    rule: '식품 100g(ml)당 당류 0.5g 미만',
    note: '무설탕·제로슈거도 같은 기준을 따릅니다.',
  },
  {
    sample: { sugar: 1.6, serving: 40, unit: 'g' },
    name: '저당',
    rule: '식품 100g당 5g 미만, 또는 100ml당 2.5g 미만',
    note: '음료는 고체보다 기준이 엄격합니다.',
  },
  {
    sample: { sugar: 4.9, serving: 70, unit: 'g' },
    name: '당 줄임 (덜달 자체 표기)',
    rule: '위 기준을 넘지만 일반 제품보다 당을 줄인 메뉴',
    note: '저당으로 부르지 않고 따로 표시합니다.',
  },
];

export default function AboutPage() {
  return (
    <main className="narrow">
      <h1 className="page-title">덜달의 저당 기준</h1>
      <p className="page-desc">
        &ldquo;저당&rdquo;이라는 말은 기분이 아니라 숫자로 정해져 있습니다. 덜달은 식품의약품안전처
        「식품등의 표시기준」의 영양강조표시 기준을 그대로 적용해 모든 메뉴의 등급을 계산합니다.
      </p>

      <section className="panel">
        <h2>등급 기준</h2>
        <ul className="rule-list">
          {rules.map((r) => (
            <li key={r.name}>
              <SugarBadge product={r.sample} showGram={false} />
              <div>
                <b>{r.name}</b> — {r.rule}
                <p className="muted small">{r.note}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="panel">
        <h2>하루 당류 목표 25g은 어디서 왔나요?</h2>
        <p>
          세계보건기구(WHO)는 성인과 어린이 모두 유리당(첨가당과 꿀·시럽·과일주스의 당) 섭취를 하루
          총열량의 10% 미만으로 줄이라고 권고하고, 5% 미만(약 25g)으로 더 줄이면 추가적인 건강상 이점이
          있다고 봅니다. 장바구니의 당류 미터는 이 25g을 목표선으로 씁니다.
        </p>
        <p className="muted small">
          참고: 영양 표시의 &ldquo;당류&rdquo;는 우유·과일에 원래 든 당까지 포함한 총당류라서 WHO의
          유리당과 정확히 같지는 않습니다. 미터는 의학적 판단이 아닌 참고용입니다.
        </p>
      </section>

      <section className="panel">
        <h2>출처</h2>
        <ul className="source-list">
          <li>식품의약품안전처 고시 「식품등의 표시기준」 — 영양강조표시 기준(당류 저·무 기준)</li>
          <li>WHO, Guideline: Sugars intake for adults and children (2015)</li>
          <li>개발자용 데이터 API: <Link href="/api/products">/api/products</Link> (?category=, ?level=, ?maxSugar=)</li>
        </ul>
      </section>
    </main>
  );
}
