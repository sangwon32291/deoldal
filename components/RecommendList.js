'use client';

import { useEffect, useState } from 'react';
import { addToCart } from '@/lib/store';
import { formatPrice } from '@/lib/sugar';

// 브라우저에서 우리 API(/api/products?level=zero)를 불러와 "무당 간식"을 추천한다.
// 로딩 · 오류(다시 시도) · 빈 데이터 · 성공 네 가지 상태를 모두 다룬다.
export default function RecommendList({ cartIds }) {
  const [status, setStatus] = useState('loading'); // loading | error | done
  const [items, setItems] = useState([]);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false; // 화면을 떠난 뒤 늦게 온 응답은 무시
    fetch('/api/products?level=zero')
      .then((res) => {
        if (!res.ok) throw new Error('추천 메뉴를 가져오지 못했어요.');
        return res.json();
      })
      .then((data) => {
        if (ignore) return;
        setItems(data.products);
        setStatus('done');
      })
      .catch(() => {
        if (!ignore) setStatus('error');
      });
    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  function retry() {
    setStatus('loading');
    setReloadKey((k) => k + 1);
  }

  // 이미 담은 메뉴와 품절은 빼고 보여 준다 (파생 데이터)
  const visible = items.filter((p) => !cartIds.includes(p.id) && !p.soldOut).slice(0, 3);

  return (
    <div className="recommend">
      <h3>🍃 함께 담기 좋은 무당 간식</h3>
      {status === 'loading' && (
        <div className="rec-list" aria-busy="true">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rec-item sk" />
          ))}
        </div>
      )}
      {status === 'error' && (
        <p className="rec-msg">
          추천 메뉴를 불러오지 못했어요.{' '}
          <button className="link-btn" onClick={retry}>다시 시도</button>
        </p>
      )}
      {status === 'done' &&
        (visible.length === 0 ? (
          <p className="rec-msg">추천할 무당 간식을 모두 담으셨어요 👏</p>
        ) : (
          <ul className="rec-list">
            {visible.map((p) => (
              <li key={p.id} className="rec-item">
                <span aria-hidden="true">{p.emoji}</span>
                <span className="rec-name">{p.name}</span>
                <span className="rec-price">{formatPrice(p.price)}</span>
                <button className="btn btn-sm" onClick={() => addToCart(p)}>+ 담기</button>
              </li>
            ))}
          </ul>
        ))}
    </div>
  );
}
