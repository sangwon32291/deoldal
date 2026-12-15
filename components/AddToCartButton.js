'use client';

import { useState } from 'react';
import Link from 'next/link';
import QtyStepper from './QtyStepper';
import { addToCart } from '@/lib/store';

// 담기 버튼
// compact: 카드용 작은 버튼 / 기본: 상세 페이지용 (수량 선택 + 담은 뒤 안내)
export default function AddToCartButton({ product, compact = false }) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (product.soldOut) {
    return (
      <button className={compact ? 'btn btn-sm' : 'btn btn-lg'} disabled>
        품절
      </button>
    );
  }

  function handleAdd() {
    addToCart(product, compact ? 1 : qty);
    setAdded(true);
    if (compact) setTimeout(() => setAdded(false), 1200);
  }

  if (compact) {
    return (
      <button
        className={added ? 'btn btn-sm btn-primary done' : 'btn btn-sm btn-primary'}
        onClick={handleAdd}
        aria-label={`${product.name} 장바구니에 담기`}
      >
        {added ? '담았어요 ✓' : '담기'}
      </button>
    );
  }

  return (
    <div className="add-box">
      <div className="add-row">
        <QtyStepper value={qty} onChange={setQty} min={1} max={20} />
        <button className="btn btn-lg btn-primary" onClick={handleAdd}>
          장바구니 담기
        </button>
      </div>
      {added && (
        <p className="added-msg" role="status">
          장바구니에 담았어요. <Link href="/cart">장바구니 보기 →</Link>
        </p>
      )}
    </div>
  );
}
