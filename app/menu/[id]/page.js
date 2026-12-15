import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import products, { categories } from '@/data/products';
import { getProduct, getProducts } from '@/lib/products';
import { getSugarLevel, sugarPer100, formatPrice, formatGram } from '@/lib/sugar';
import SugarBadge from '@/components/SugarBadge';
import SugarMeter from '@/components/SugarMeter';
import AddToCartButton from '@/components/AddToCartButton';
import ProductCard from '@/components/ProductCard';

// 빌드할 때 미리 만들어 둘 주소: /menu/1 ~ /menu/16 (루나 카페 실습19)
export function generateStaticParams() {
  return products.map((product) => ({ id: String(product.id) }));
}

// 상품마다 다른 탭 제목
export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = await getProduct(id);
  return {
    title: product ? product.name : '없는 메뉴',
    description: product ? product.desc : undefined,
  };
}

export default function ProductDetailPage({ params }) {
  return (
    <main>
      <Link href="/menu" className="back">← 전체 메뉴</Link>
      <Suspense fallback={<p className="loading-text" role="status">메뉴 정보를 불러오는 중...</p>}>
        <ProductDetail params={params} />
      </Suspense>
    </main>
  );
}

async function ProductDetail({ params }) {
  const { id } = await params; // 주소의 [id] (문자열)
  const product = await getProduct(id);
  if (!product) notFound(); // 없는 번호 → not-found.js

  const level = getSugarLevel(product);
  const category = categories.find((c) => c.key === product.category);
  const per100 = sugarPer100(product);

  return (
    <>
      <article className="detail">
        <div className={`detail-thumb cat-${product.category}`} aria-hidden="true">
          {product.emoji}
        </div>
        <div className="detail-body">
          <p className="eyebrow">{category?.emoji} {category?.label}</p>
          <h1>
            {product.name}
            {product.isNew && <span className="badge-new">NEW</span>}
          </h1>
          <SugarBadge product={product} size="lg" />
          <p className="detail-desc">{product.desc}</p>
          <p className="detail-price">
            {product.soldOut ? <span className="soldout-label">품절</span> : formatPrice(product.price)}
          </p>
          <AddToCartButton product={product} />
        </div>
      </article>

      <section className="detail-grid">
        <div className="panel">
          <h2>영양 정보</h2>
          <table className="nutrition">
            <thead>
              <tr><th>항목</th><th>1회 제공량 ({product.serving}{product.unit})</th><th>100{product.unit}당</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>당류</td>
                <td><b>{formatGram(product.sugar)}g</b></td>
                <td>{formatGram(Math.round(per100 * 10) / 10)}g</td>
              </tr>
              <tr>
                <td>열량</td>
                <td>{product.kcal}kcal</td>
                <td>{Math.round((product.kcal / product.serving) * 100)}kcal</td>
              </tr>
              <tr><td>단맛 재료</td><td colSpan={2}>{product.sweetener}</td></tr>
              <tr><td>등급</td><td colSpan={2}>{level.label}</td></tr>
            </tbody>
          </table>
        </div>
        <div className="panel">
          <h2>하루 목표 대비</h2>
          <SugarMeter grams={product.sugar} title="이 메뉴 1개의 당류" />
          <p className="muted small">
            등급은 100{product.unit}당 당류로 정하고, 미터는 실제로 먹는 1회 제공량으로 계산해요.
            양이 많은 메뉴는 저당이어도 미터가 길어질 수 있어요.
          </p>
        </div>
      </section>

      <Suspense fallback={null}>
        <Related product={product} />
      </Suspense>
    </>
  );
}

// 같은 카테고리의 다른 메뉴 (최대 3개, 없으면 섹션 자체를 그리지 않음)
async function Related({ product }) {
  const all = await getProducts();
  const related = all
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  if (related.length === 0) return null;

  return (
    <section>
      <h2 className="section-title">같은 카테고리 메뉴</h2>
      <div className="product-grid">
        {related.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
