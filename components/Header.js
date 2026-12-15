import Link from 'next/link';
import NavLinks from './NavLinks';

// 공통 헤더 — layout.js에 한 번만 넣으면 모든 페이지에 나온다 (루나 카페 실습15)
export default function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="logo">
          <span className="logo-mark" aria-hidden="true">🌿</span>
          덜달
        </Link>
        <NavLinks />
      </div>
    </header>
  );
}
