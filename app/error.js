'use client';

import Link from 'next/link';

// 렌더링 중 오류가 나면 페이지 대신 표시 (Next.js 16.3+ : retry로 다시 시도)
export default function Error({ error, retry }) {
  return (
    <main className="narrow">
      <div className="empty-state">
        <div className="empty-icon" aria-hidden="true">⚠️</div>
        <p className="empty-title">문제가 발생했어요</p>
        <p className="empty-desc">{error?.message || '잠시 후 다시 시도해 주세요.'}</p>
        <div className="receipt-actions">
          <button className="btn btn-primary" onClick={() => retry()}>다시 시도</button>
          <Link href="/" className="btn">홈으로</Link>
        </div>
      </div>
    </main>
  );
}
