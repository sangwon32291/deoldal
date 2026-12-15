import EmptyState from '@/components/EmptyState';

export default function NotFound() {
  return (
    <main className="narrow">
      <EmptyState
        icon="🍽️"
        title="찾는 메뉴가 없어요 (404)"
        desc="주소가 바뀌었거나 판매가 끝난 메뉴일 수 있어요."
        actionHref="/menu"
        actionLabel="전체 메뉴 보기"
      />
    </main>
  );
}
