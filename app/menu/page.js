import { Suspense } from 'react';
import { getProducts } from '@/lib/products';
import MenuBoard from '@/components/MenuBoard';
import ProductGridSkeleton from '@/components/ProductGridSkeleton';

export const metadata = {
  title: '메뉴',
};

export default function MenuPage() {
  return (
    <main>
      <h1 className="page-title">전체 메뉴</h1>
      <p className="page-desc">카테고리·당류 등급·검색어로 원하는 간식을 찾아보세요.</p>
      <Suspense fallback={<ProductGridSkeleton count={8} />}>
        <MenuData />
      </Suspense>
    </main>
  );
}

// 서버에서 데이터를 가져와 Client Component에 Props로 내려준다 (루나 카페 실습10·18)
async function MenuData() {
  const products = await getProducts();
  return <MenuBoard products={products} />;
}
