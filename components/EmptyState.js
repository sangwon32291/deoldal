import Link from 'next/link';

// 빈 데이터 상태 — 검색 결과 없음, 빈 장바구니, 준비 중 카테고리 등에서 재사용
export default function EmptyState({ icon = '🫙', title, desc, actionHref, actionLabel, children }) {
  return (
    <div className="empty-state">
      <div className="empty-icon" aria-hidden="true">{icon}</div>
      <p className="empty-title">{title}</p>
      {desc && <p className="empty-desc">{desc}</p>}
      {actionHref && (
        <Link href={actionHref} className="btn btn-primary">
          {actionLabel}
        </Link>
      )}
      {children}
    </div>
  );
}
