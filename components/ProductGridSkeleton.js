// 로딩 상태 — 상품 카드 모양의 회색 자리표시
export default function ProductGridSkeleton({ count = 4, message = '저당 메뉴를 불러오는 중입니다...' }) {
  return (
    <div aria-busy="true">
      <p className="loading-text" role="status">{message}</p>
      <div className="product-grid">
        {Array.from({ length: count }, (_, i) => (
          <div key={i} className="product-card skeleton">
            <div className="thumb sk" />
            <div className="card-body">
              <div className="sk sk-line" />
              <div className="sk sk-line short" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
