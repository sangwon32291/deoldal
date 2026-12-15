// 덜달 판매 상품 데이터 (가상의 상품)
// sugar: 1회 제공량당 당류(g) / serving: 1회 제공량 / unit: 'g' 또는 'ml'
// kcal: 1회 제공량당 열량 / sweetener: 단맛을 낸 재료

export const categories = [
  { key: 'snack', label: '스낵', emoji: '🥨' },
  { key: 'bakery', label: '베이커리', emoji: '🥐' },
  { key: 'dessert', label: '디저트', emoji: '🍮' },
  { key: 'drink', label: '음료', emoji: '🥤' },
  { key: 'meal', label: '간편식', emoji: '🍙' },
  { key: 'ice', label: '아이스', emoji: '🍦' }, // 아직 상품이 없는 카테고리 (빈 상태 확인용)
];

const products = [
  {
    id: 1, emoji: '🍪', name: '알룰로스 오트 쿠키', category: 'snack',
    price: 3500, sugar: 1.6, serving: 40, unit: 'g', kcal: 165,
    sweetener: '알룰로스', isNew: false, soldOut: false,
    desc: '귀리와 통밀로 구워 바삭하고 고소한 쿠키. 설탕 대신 알룰로스로 단맛을 냈어요.',
  },
  {
    id: 2, emoji: '🥨', name: '통밀 프레첼 스틱', category: 'snack',
    price: 2900, sugar: 0.2, serving: 50, unit: 'g', kcal: 190,
    sweetener: '첨가 없음', isNew: false, soldOut: false,
    desc: '짭짤한 맛으로 단 간식이 당길 때를 넘기는 통밀 프레첼.',
  },
  {
    id: 3, emoji: '🍫', name: '카카오 단백질바', category: 'snack',
    price: 3200, sugar: 1.8, serving: 45, unit: 'g', kcal: 180,
    sweetener: '에리스리톨', isNew: true, soldOut: false,
    desc: '단백질 12g이 들어간 진한 카카오 바. 운동 후 간식으로 좋아요.',
  },
  {
    id: 4, emoji: '🥜', name: '구운 견과 믹스', category: 'snack',
    price: 4900, sugar: 1.1, serving: 30, unit: 'g', kcal: 180,
    sweetener: '첨가 없음', isNew: false, soldOut: false,
    desc: '아몬드·호두·캐슈너트를 기름 없이 구웠어요. 견과 자체의 당만 들어 있어요.',
  },
  {
    id: 5, emoji: '🥐', name: '버터 크루아상 (당 줄임)', category: 'bakery',
    price: 3800, sugar: 4.9, serving: 70, unit: 'g', kcal: 280,
    sweetener: '알룰로스', isNew: false, soldOut: false,
    desc: '일반 크루아상보다 당을 줄였지만 저당 기준(100g당 5g 미만)에는 미치지 않아요.',
  },
  {
    id: 6, emoji: '🍞', name: '통밀 식빵', category: 'bakery',
    price: 5200, sugar: 1.5, serving: 50, unit: 'g', kcal: 125,
    sweetener: '첨가 없음', isNew: false, soldOut: true,
    desc: '통밀 100%로 구운 담백한 식빵. 2장(50g) 기준 영양 정보예요.',
  },
  {
    id: 7, emoji: '🧁', name: '말차 머핀', category: 'bakery',
    price: 4300, sugar: 3.6, serving: 80, unit: 'g', kcal: 230,
    sweetener: '에리스리톨', isNew: true, soldOut: false,
    desc: '제주 말차를 넣어 쌉싸름한 향이 살아 있는 촉촉한 머핀.',
  },
  {
    id: 8, emoji: '🍰', name: '저당 치즈케이크', category: 'dessert',
    price: 6800, sugar: 3.2, serving: 100, unit: 'g', kcal: 290,
    sweetener: '알룰로스', isNew: true, soldOut: false,
    desc: '크림치즈의 꾸덕함은 그대로, 당은 줄인 뉴욕 스타일 치즈케이크.',
  },
  {
    id: 9, emoji: '🍮', name: '바닐라 푸딩 제로', category: 'dessert',
    price: 3900, sugar: 0.5, serving: 120, unit: 'g', kcal: 70,
    sweetener: '스테비아', isNew: false, soldOut: false,
    desc: '부드럽게 떠먹는 바닐라 푸딩. 100g당 당류 0.5g 미만이에요.',
  },
  {
    id: 10, emoji: '🥣', name: '그릭요거트 볼', category: 'dessert',
    price: 5500, sugar: 4.5, serving: 150, unit: 'g', kcal: 140,
    sweetener: '첨가 없음', isNew: false, soldOut: false,
    desc: '꾸덕한 그릭요거트에 견과와 베리를 올렸어요. 당류는 우유와 과일에서 나와요.',
  },
  {
    id: 11, emoji: '🍋', name: '제로 레몬에이드', category: 'drink',
    price: 4500, sugar: 0, serving: 355, unit: 'ml', kcal: 10,
    sweetener: '스테비아', isNew: false, soldOut: false,
    desc: '생레몬즙에 탄산수를 더한 상큼한 에이드.',
  },
  {
    id: 12, emoji: '🧋', name: '저당 흑임자 라떼', category: 'drink',
    price: 5300, sugar: 6.6, serving: 300, unit: 'ml', kcal: 120,
    sweetener: '알룰로스', isNew: true, soldOut: false,
    desc: '볶은 흑임자의 고소함을 살린 라떼. 우유에 든 당이 대부분이에요.',
  },
  {
    id: 13, emoji: '🍑', name: '복숭아 아이스티 (당 줄임)', category: 'drink',
    price: 3800, sugar: 15, serving: 500, unit: 'ml', kcal: 65,
    sweetener: '설탕 + 스테비아', isNew: false, soldOut: false,
    desc: '일반 아이스티보다 당을 줄였지만 음료 저당 기준(100ml당 2.5g 미만)은 넘어요.',
  },
  {
    id: 14, emoji: '🥛', name: '무가당 두유', category: 'drink',
    price: 2500, sugar: 0.8, serving: 190, unit: 'ml', kcal: 80,
    sweetener: '첨가 없음', isNew: false, soldOut: false,
    desc: '콩과 물만으로 만든 담백한 두유.',
  },
  {
    id: 15, emoji: '🍙', name: '닭가슴살 곤약 김밥', category: 'meal',
    price: 6500, sugar: 3.1, serving: 220, unit: 'g', kcal: 310,
    sweetener: '첨가 없음', isNew: false, soldOut: false,
    desc: '곤약밥에 닭가슴살과 채소를 듬뿍 넣은 든든한 한 끼.',
  },
  {
    id: 16, emoji: '🍱', name: '현미 유부초밥', category: 'meal',
    price: 5800, sugar: 9.0, serving: 200, unit: 'g', kcal: 330,
    sweetener: '알룰로스', isNew: false, soldOut: false,
    desc: '100g당으로는 저당이지만 한 팩 양이 많아 1회 당류는 9g이에요.',
  },
];

export default products;
