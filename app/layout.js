import './globals.css';
import Header from '@/components/Header';
import Link from 'next/link';

export const metadata = {
  title: {
    default: '덜달 — 저당 간식 주문',
    template: '%s | 덜달',
  },
  description: '당류 신호등으로 고르는 저당 간식·음식 주문 서비스, 덜달',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <Header />
        {children}
        <footer className="site-footer">
          <p>
            덜달 · 프론트엔드 프레임워크 활용 개인 과제 (Next.js) ·{' '}
            <Link href="/about">저당 기준과 출처</Link>
          </p>
          <p className="muted">상품은 모두 가상의 예시이며, 영양 정보는 학습용으로 만든 값입니다.</p>
        </footer>
      </body>
    </html>
  );
}
