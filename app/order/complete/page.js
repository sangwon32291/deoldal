import OrderReceipt from '@/components/OrderReceipt';

export const metadata = {
  title: '주문 완료',
};

export default function OrderCompletePage() {
  return (
    <main className="narrow">
      <OrderReceipt />
    </main>
  );
}
