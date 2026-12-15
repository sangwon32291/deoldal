'use client';

import { useState } from 'react';
import ProductCard from './ProductCard';
import EmptyState from './EmptyState';
import { categories } from '@/data/products';
import { getSugarLevel } from '@/lib/sugar';

const sugarFilters = [
  { key: 'all', label: '전체' },
  { key: 'zero', label: '무당만' },
  { key: 'low', label: '저당 이상' },
];

const sorts = [
  { key: 'recommend', label: '추천순' },
  { key: 'sugar', label: '당류 낮은순' },
  { key: 'price', label: '가격 낮은순' },
];

// 메뉴판 — 진짜 state는 검색어·카테고리·당류 필터·정렬·품절 숨김 5개뿐,
// 걸러진 목록과 개수는 모두 계산값(파생 데이터)이다 (루나 카페 실습10·11)
export default function MenuBoard({ products }) {
  const [keyword, setKeyword] = useState('');
  const [category, setCategory] = useState('all');
  const [sugarFilter, setSugarFilter] = useState('all');
  const [sort, setSort] = useState('recommend');
  const [hideSoldOut, setHideSoldOut] = useState(false);

  const word = keyword.trim();
  const filtered = products
    .filter((p) => category === 'all' || p.category === category)
    .filter((p) => p.name.includes(word) || p.desc.includes(word))
    .filter((p) => {
      const level = getSugarLevel(p).key;
      if (sugarFilter === 'zero') return level === 'zero';
      if (sugarFilter === 'low') return level === 'zero' || level === 'low';
      return true;
    })
    .filter((p) => !hideSoldOut || !p.soldOut);

  // sort는 원본을 바꾸므로 복사본([...])을 정렬한다 (불변성)
  const sorted = [...filtered].sort((a, b) => {
    if (sort === 'sugar') return a.sugar - b.sugar;
    if (sort === 'price') return a.price - b.price;
    return Number(b.isNew) - Number(a.isNew) || a.id - b.id;
  });

  const categoryCount = (key) =>
    key === 'all' ? products.length : products.filter((p) => p.category === key).length;

  const isFiltered = word !== '' || sugarFilter !== 'all' || hideSoldOut;
  const currentCategory = categories.find((c) => c.key === category);

  function resetFilters() {
    setKeyword('');
    setSugarFilter('all');
    setHideSoldOut(false);
  }

  return (
    <section>
      <div className="toolbar">
        <input
          className="search"
          type="search"
          placeholder="메뉴 이름이나 설명으로 검색 (예: 치즈, 말차)"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          aria-label="메뉴 검색"
        />
        <select
          className="select"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          aria-label="정렬"
        >
          {sorts.map((s) => (
            <option key={s.key} value={s.key}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      <div className="tabs" role="tablist" aria-label="카테고리">
        {[{ key: 'all', label: '전체', emoji: '🌿' }, ...categories].map((cat) => (
          <button
            key={cat.key}
            role="tab"
            aria-selected={category === cat.key}
            className={category === cat.key ? 'tab active' : 'tab'}
            onClick={() => setCategory(cat.key)}
          >
            {cat.emoji} {cat.label} <span className="tab-count">{categoryCount(cat.key)}</span>
          </button>
        ))}
      </div>

      <div className="filter-row">
        <div className="chips" aria-label="당류 필터">
          {sugarFilters.map((f) => (
            <button
              key={f.key}
              className={sugarFilter === f.key ? 'chip active' : 'chip'}
              onClick={() => setSugarFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>
        <label className="check">
          <input
            type="checkbox"
            checked={hideSoldOut}
            onChange={(e) => setHideSoldOut(e.target.checked)}
          />
          품절 숨기기
        </label>
      </div>

      <p className="result-count">
        검색 결과 <b>{sorted.length}</b>개
      </p>

      {sorted.length > 0 ? (
        <div className="product-grid">
          {sorted.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : categoryCount(category) === 0 ? (
        <EmptyState
          icon={currentCategory?.emoji}
          title={`${currentCategory?.label} 메뉴는 준비 중이에요`}
          desc="당을 줄인 레시피를 테스트하고 있어요. 곧 만나요!"
        />
      ) : (
        <EmptyState
          icon="🔍"
          title="조건에 맞는 메뉴가 없어요"
          desc={isFiltered ? '검색어나 필터를 바꿔 보세요.' : '다른 카테고리를 둘러보세요.'}
        >
          {isFiltered && (
            <button className="btn" onClick={resetFilters}>
              필터 초기화
            </button>
          )}
        </EmptyState>
      )}
    </section>
  );
}
