import products from '@/data/products';
import { getSugarLevel } from '@/lib/sugar';

// GET /api/products
//   ?category=snack   카테고리 필터
//   ?level=zero|low   당류 등급 필터 (low는 무당 포함)
//   ?maxSugar=3       1회 제공량 당류가 3g 이하인 것만
export async function GET(request) {
  const params = request.nextUrl.searchParams;
  const category = params.get('category');
  const level = params.get('level');
  const maxSugar = params.get('maxSugar');

  // 실제 서버처럼 응답에 약간의 시간이 걸리게 한다 (로딩 상태 확인용)
  await new Promise((resolve) => setTimeout(resolve, 600));

  const result = products
    .filter((p) => !category || p.category === category)
    .filter((p) => {
      if (!level) return true;
      const key = getSugarLevel(p).key;
      return level === 'low' ? key === 'zero' || key === 'low' : key === level;
    })
    .filter((p) => maxSugar === null || p.sugar <= Number(maxSugar))
    .map((p) => ({ ...p, sugarLevel: getSugarLevel(p).label }));

  return Response.json({ count: result.length, products: result });
}
