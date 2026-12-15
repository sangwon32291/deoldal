import CartView from '@/components/CartView';

export const metadata = {
  title: '장바구니',
};

export default function CartPage() {
  return (
    <main>
      <h1 className="page-title">장바구니</h1>
      <CartView />
    </main>
  );
}
