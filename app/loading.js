import ProductGridSkeleton from '@/components/ProductGridSkeleton';

export default function Loading() {
  return (
    <main>
      <ProductGridSkeleton count={4} message="페이지를 준비하는 중입니다..." />
    </main>
  );
}
