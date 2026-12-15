import products from '@/data/products';

// 실제 서비스라면 여기서 DB나 외부 API를 호출한다.
// 루나 카페 실습18처럼 "느린 서버"를 흉내 내고, 실습19처럼 'use cache'로 결과를 캐시한다.
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getProducts() {
  'use cache';
  await delay(1200);
  return products;
}

export async function getProduct(id) {
  'use cache';
  await delay(800);
  return products.find((product) => product.id === Number(id));
}
