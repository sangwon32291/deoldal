# 🌿 덜달 — 당류 신호등으로 고르는 저당 간식 주문

프론트엔드 프레임워크 활용 · 자유 주제 개인 프로젝트 (이상원 · 22071045)

- 배포 주소: https://deoldal.vercel.app
- GitHub: https://github.com/sangwon32291/deoldal
- 기술: Next.js 16 (App Router, Cache Components) · React 19 · JavaScript · CSS

## 주요 기능

| 페이지 | 기능 |
|---|---|
| `/` 홈 | 신규 저당 메뉴(서버 데이터 + Suspense 스켈레톤), 당류 신호등 설명 |
| `/menu` 메뉴 | 검색 · 카테고리 탭 · 당류 등급 필터 · 정렬 · 품절 숨기기, 결과 0개 안내 |
| `/menu/[id]` 상세 | 영양 정보(1회 제공량·100g당), 하루 목표 대비 당류 미터, 수량 선택 담기, 404 처리 |
| `/cart` 장바구니 | 수량 변경·삭제·비우기, 합계·배달비, **주문 당류 합계 미터**, 무당 간식 추천(API 호출), 주문 폼 검증 |
| `/order/complete` | 주문 완료 영수증 (최근 주문 없으면 안내) |
| `/about` | 저당·무당 기준과 출처 |
| `/api/products` | JSON API — `?category=`, `?level=zero\|low`, `?maxSugar=` |

## 당류 등급 규칙 (`lib/sugar.js`)

식약처 「식품등의 표시기준」 영양강조표시 기준을 따릅니다.

- **무당**: 100g(ml)당 당류 0.5g 미만
- **저당**: 100g당 5g 미만, 음료는 100ml당 2.5g 미만
- **당 줄임**: 위 기준을 넘는 메뉴 (덜달 자체 표기)
- 하루 목표 25g: WHO 당류 섭취 가이드라인(2015)의 조건부 권고(총열량 5% 미만)

## 폴더 구조

```
app/            페이지(라우트) · loading.js · error.js · not-found.js · api/products/route.js
components/     재사용 컴포넌트 (ProductCard, SugarBadge, SugarMeter, QtyStepper, EmptyState …)
data/           상품 데이터 (가상의 상품)
lib/            products.js(느린 서버 + 'use cache'), sugar.js(등급 계산), store.js(장바구니 저장소)
```

## 실행

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # 배포 전 빌드 확인
```

> 상품과 영양 정보는 학습용으로 만든 가상의 값이며, 결제는 일어나지 않습니다.
