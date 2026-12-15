'use client';

import Link from 'next/link';
import EmptyState from './EmptyState';
import SugarMeter from './SugarMeter';
import { useStore } from '@/lib/store';
import { formatPrice, formatGram } from '@/lib/sugar';

export default function OrderReceipt() {
  const { ready, lastOrder } = useStore();

  if (!ready) {
    return <p className="loading-text" role="status">주문 내역을 불러오는 중...</p>;
  }

  if (!lastOrder) {
    return (
      <EmptyState
        icon="🧾"
        title="최근 주문 내역이 없어요"
        desc="장바구니에서 주문하면 여기에서 확인할 수 있어요."
        actionHref="/menu"
        actionLabel="메뉴 보러 가기"
      />
    );
  }

  const time = new Date(lastOrder.orderedAt).toLocaleString('ko-KR', {
    month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit',
  });

  return (
    <div className="receipt">
      <div className="receipt-head">
        <div className="check-icon" aria-hidden="true">✓</div>
        <h1>주문이 접수되었어요</h1>
        <p className="muted">
          주문번호 #{String(lastOrder.id).slice(-6)} · {time}
        </p>
      </div>

      <ul className="receipt-list">
        {lastOrder.items.map((item) => (
          <li key={item.id}>
            <span>{item.emoji} {item.name} × {item.qty}</span>
            <span>{formatPrice(item.price * item.qty)}</span>
          </li>
        ))}
      </ul>

      <dl className="price-table">
        <div><dt>배달비</dt><dd>{lastOrder.deliveryFee === 0 ? '무료' : formatPrice(lastOrder.deliveryFee)}</dd></div>
        <div className="total"><dt>결제 금액</dt><dd>{formatPrice(lastOrder.totalPrice)}</dd></div>
        <div><dt>받는 분</dt><dd>{lastOrder.customer.name} · {lastOrder.customer.request}</dd></div>
      </dl>

      <SugarMeter grams={lastOrder.totalSugar} title={`주문 당류 합계 (${formatGram(lastOrder.totalSugar)}g)`} />

      <div className="receipt-actions">
        <Link href="/menu" className="btn btn-primary">계속 둘러보기</Link>
        <Link href="/" className="btn">홈으로</Link>
      </div>
    </div>
  );
}
