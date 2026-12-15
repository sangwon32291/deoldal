'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useStore, summarize } from '@/lib/store';

const links = [
  { href: '/', label: '홈' },
  { href: '/menu', label: '메뉴' },
  { href: '/about', label: '저당 기준' },
];

// 현재 페이지 강조 + 장바구니 개수 배지 (어느 페이지에서 담아도 바로 반영)
export default function NavLinks() {
  const pathname = usePathname();
  const { ready, cart } = useStore();
  const { totalQty } = summarize(cart);

  function isActive(href) {
    return href === '/' ? pathname === '/' : pathname.startsWith(href);
  }

  return (
    <nav className="nav">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={isActive(link.href) ? 'nav-link active' : 'nav-link'}
        >
          {link.label}
        </Link>
      ))}
      <Link
        href="/cart"
        className={isActive('/cart') ? 'nav-cart active' : 'nav-cart'}
        aria-label={`장바구니 ${totalQty}개`}
      >
        🛒 장바구니
        {ready && totalQty > 0 && <span className="cart-count">{totalQty}</span>}
      </Link>
    </nav>
  );
}
