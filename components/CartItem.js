import Link from 'next/link';
import QtyStepper from './QtyStepper';
import { formatPrice, formatGram } from '@/lib/sugar';

// 장바구니 한 줄 — 바꾸는 함수는 모두 Props로 받아 호출만 한다
export default function CartItem({ item, onChangeQty, onRemove }) {
  return (
    <li className="cart-item">
      <span className="cart-emoji" aria-hidden="true">{item.emoji}</span>
      <div className="cart-info">
        <Link href={`/menu/${item.id}`} className="cart-name">{item.name}</Link>
        <p className="cart-sub">
          {formatPrice(item.price)} · 당류 {formatGram(item.sugar)}g × {item.qty}
        </p>
      </div>
      <QtyStepper
        value={item.qty}
        min={0}
        onChange={(next) => onChangeQty(item.id, next - item.qty)}
        label={`${item.name} 수량`}
      />
      <b className="cart-line">{formatPrice(item.price * item.qty)}</b>
      <button className="icon-btn" onClick={() => onRemove(item.id)} aria-label={`${item.name} 삭제`}>
        ✕
      </button>
    </li>
  );
}
