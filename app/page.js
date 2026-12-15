import { Suspense } from 'react';
import Link from 'next/link';
import { getProducts } from '@/lib/products';
import ProductCard from '@/components/ProductCard';
import ProductGridSkeleton from '@/components/ProductGridSkeleton';
import SugarBadge from '@/components/SugarBadge';

// 신호등 읽는 법에 보여 줄 예시 (배지 컴포넌트 재사용)
const legend = [
  { sugar: 0.2, serving: 50, unit: 'g', text: '100g(ml)당 당류 0.5g 미만' },
  { sugar: 1.6, serving: 40, unit: 'g', text: '100g당 5g 미만 · 음료는 100ml당 2.5g 미만' },
  { sugar: 4.9, serving: 70, unit: 'g', text: '일반 제품보다 줄였지만 저당 기준은 넘음' },
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div>
          <p className="eyebrow">당류 신호등으로 고르는 간식</p>
          <h1>
            달콤함은 남기고,
            <br />
            <span className="accent">당은 덜어 냈어요.</span>
          </h1>
          <p className="hero-desc">
            모든 메뉴에 1회 제공량당 당류와 무당·저당 등급을 표시합니다.
            장바구니에서는 이번 주문의 당류가 하루 목표의 몇 %인지 바로 보여 드려요.
          </p>
          <div className="hero-actions">
            <Link href="/menu" className="btn btn-lg btn-primary">메뉴 보러 가기</Link>
            <Link href="/about" className="btn btn-lg">저당 기준 알아보기</Link>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <span>🍰</span><span>🍪</span><span>🍋</span><span>🧁</span>
        </div>
      </section>

      <section className="legend">
        <h2>당류 신호등 읽는 법</h2>
        <div className="legend-grid">
          {legend.map((item) => (
            <div key={item.text} className="legend-item">
              <SugarBadge product={item} showGram={false} />
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="section-head">
          <h2>이번 주 새로 나온 저당 메뉴</h2>
          <Link href="/menu" className="more">전체 메뉴 →</Link>
        </div>
        {/* 데이터를 기다리는 부분만 Suspense로 감싼다 (루나 카페 실습16·18) */}
        <Suspense fallback={<ProductGridSkeleton count={4} />}>
          <NewProducts />
        </Suspense>
      </section>
    </main>
  );
}

async function NewProducts() {
  const products = await getProducts();
  const picks = products.filter((p) => p.isNew && !p.soldOut).slice(0, 4);

  return (
    <div className="product-grid">
      {picks.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
