// 장바구니·주문 저장소
// - 여러 페이지(메뉴, 상세, 장바구니, 헤더 배지)가 같은 장바구니를 써야 한다.
// - localStorage는 서버에 없으므로, 서버에서 그릴 때는 SERVER_STATE(ready: false)를 쓰고
//   브라우저에서는 저장된 값을 읽어 온다 → React의 useSyncExternalStore가 둘을 이어 준다.
// - state는 항상 "새 객체"로 교체한다 (불변성 — 루나 카페 2주차).
import { useSyncExternalStore } from 'react';

const STORAGE_KEY = 'deoldal-store';
const SERVER_STATE = { ready: false, cart: [], lastOrder: null };

let state = SERVER_STATE;
let loaded = false;
const listeners = new Set();

function load() {
  if (loaded || typeof window === 'undefined') return;
  loaded = true;
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    state = {
      ready: true,
      cart: Array.isArray(saved?.cart) ? saved.cart : [],
      lastOrder: saved?.lastOrder ?? null,
    };
  } catch {
    state = { ready: true, cart: [], lastOrder: null };
  }
}

function setState(next) {
  load();
  state = { ...state, ...next };
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ cart: state.cart, lastOrder: state.lastOrder })
    );
  } catch {
    // 저장 공간이 없거나 막힌 브라우저 — 화면 동작은 계속한다
  }
  listeners.forEach((listener) => listener());
}

// 다른 탭에서 장바구니를 바꾸면 이 탭도 따라 바뀌게 한다
function handleStorage(e) {
  if (e.key !== STORAGE_KEY) return;
  loaded = false;
  load();
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  if (listeners.size === 0) window.addEventListener('storage', handleStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener('storage', handleStorage);
  };
}

function getSnapshot() {
  load();
  return state;
}

function getServerSnapshot() {
  return SERVER_STATE;
}

export function useStore() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

// ---------- 장바구니 동작 (루나 카페 실습12·13 패턴) ----------
export function addToCart(product, qty = 1) {
  load();
  const found = state.cart.find((item) => item.id === product.id);
  if (found) {
    changeQty(product.id, qty);
    return;
  }
  setState({
    cart: [
      ...state.cart,
      {
        id: product.id,
        emoji: product.emoji,
        name: product.name,
        price: product.price,
        sugar: product.sugar,
        qty,
      },
    ],
  });
}

export function changeQty(id, diff) {
  load();
  setState({
    cart: state.cart
      .map((item) =>
        item.id === id ? { ...item, qty: Math.min(item.qty + diff, 20) } : item
      )
      .filter((item) => item.qty > 0),
  });
}

export function removeItem(id) {
  load();
  setState({ cart: state.cart.filter((item) => item.id !== id) });
}

export function clearCart() {
  setState({ cart: [] });
}

export function placeOrder(customer, summary) {
  load();
  const order = {
    id: Date.now(), // 이벤트 핸들러 안에서 호출 → 주문 번호로 사용
    orderedAt: new Date().toISOString(),
    customer,
    items: state.cart,
    ...summary,
  };
  setState({ cart: [], lastOrder: order });
  return order;
}

// ---------- 파생 데이터 계산 (state로 만들지 않는다) ----------
export const FREE_DELIVERY_MIN = 20000;
export const DELIVERY_FEE = 3000;

export function summarize(cart) {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const itemsPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalSugar = cart.reduce((sum, item) => sum + item.sugar * item.qty, 0);
  const deliveryFee =
    itemsPrice === 0 || itemsPrice >= FREE_DELIVERY_MIN ? 0 : DELIVERY_FEE;
  return {
    totalQty,
    itemsPrice,
    deliveryFee,
    totalPrice: itemsPrice + deliveryFee,
    totalSugar: Math.round(totalSugar * 10) / 10,
  };
}
