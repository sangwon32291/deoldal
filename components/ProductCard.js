import Link from 'next/link';
import SugarBadge from './SugarBadge';
import AddToCartButton from './AddToCartButton';
import { formatPrice } from '@/lib/sugar';

// 상품 카드 — 홈(Server)과 메뉴판(Client) 양쪽에서 재사용한다
export default function ProductCard({ product }) {
  const { id, emoji, name, price, category, kcal, serving, unit, isNew, soldOut } = product;

  return (
    <article className={soldOut ? 'product-card soldout' : 'product-card'}>
      <Link href={`/menu/${id}`} className="card-link">
        <div className={`thumb cat-${category}`} aria-hidden="true">
          {emoji}
        </div>
        <div className="card-body">
          <h3 className="card-name">
            {name}
            {isNew && <span className="badge-new">NEW</span>}
          </h3>
          <SugarBadge product={product} size="sm" />
          <p className="card-meta">
            {serving}
            {unit} · {kcal}kcal
          </p>
        </div>
      </Link>
      <div className="card-foot">
        {soldOut ? (
          <span className="price soldout-label">품절</span>
        ) : (
          <span className="price">{formatPrice(price)}</span>
        )}
        <AddToCartButton product={product} compact />
      </div>
    </article>
  );
}
