'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import CartItem from './CartItem';
import OrderForm from './OrderForm';
import SugarMeter from './SugarMeter';
import EmptyState from './EmptyState';
import RecommendList from './RecommendList';
import {
  useStore, changeQty, removeItem, clearCart, placeOrder, summarize,
  FREE_DELIVERY_MIN,
} from '@/lib/store';
import { formatPrice } from '@/lib/sugar';

export default function CartView() {
  const router = useRouter();
  const { ready, cart } = useStore();
  const [ordering, setOrdering] = useState(false);
  const summary = summarize(cart); // 합계·당류는 모두 파생 데이터

  // 서버에서 그릴 때는 장바구니를 알 수 없다 → 브라우저가 읽어 올 때까지 로딩 표시
  if (!ready || ordering) {
    return (
      <p className="loading-text" role="status">
        {ordering ? '주문을 접수하는 중...' : '장바구니를 불러오는 중...'}
      </p>
    );
  }

  if (cart.length === 0) {
    return (
      <>
        <EmptyState
          icon="🛒"
          title="장바구니가 비어 있어요"
          desc="당류 신호등을 보며 오늘의 간식을 골라 보세요."
          actionHref="/menu"
          actionLabel="메뉴 보러 가기"
        />
        <RecommendList cartIds={[]} />
      </>
    );
  }

  const remain = FREE_DELIVERY_MIN - summary.itemsPrice;

  function handleOrder(customer) {
    setOrdering(true);
    placeOrder(customer, summary);
    router.push('/order/complete');
  }

  return (
    <div className="cart-layout">
      <section className="panel">
        <div className="panel-head">
          <h2>담은 메뉴 {summary.totalQty}개</h2>
          <button className="link-btn" onClick={clearCart}>전체 비우기</button>
        </div>
        <ul className="cart-list">
          {cart.map((item) => (
            <CartItem key={item.id} item={item} onChangeQty={changeQty} onRemove={removeItem} />
          ))}
        </ul>
        <RecommendList cartIds={cart.map((item) => item.id)} />
      </section>

      <aside className="panel summary">
        <SugarMeter grams={summary.totalSugar} />
        <dl className="price-table">
          <div><dt>상품 금액</dt><dd>{formatPrice(summary.itemsPrice)}</dd></div>
          <div>
            <dt>배달비</dt>
            <dd>{summary.deliveryFee === 0 ? '무료' : formatPrice(summary.deliveryFee)}</dd>
          </div>
          <div className="total"><dt>결제 예정 금액</dt><dd>{formatPrice(summary.totalPrice)}</dd></div>
        </dl>
        {remain > 0 ? (
          <p className="hint">{formatPrice(remain)} 더 담으면 배달비 무료</p>
        ) : (
          <p className="hint ok">🎁 무료 배달 조건을 채웠어요</p>
        )}
        <OrderForm onSubmit={handleOrder} totalPrice={summary.totalPrice} />
      </aside>
    </div>
  );
}
