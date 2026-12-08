import { useState, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useItems } from '../hooks/useItems';
import { CATEGORIES } from '../components/ItemForm';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { ItemList } from '../components/ItemList';
import { LoadingState } from '../components/LoadingState';
import { ErrorState } from '../components/ErrorState';
import { EmptyState } from '../components/EmptyState';

const FILTER_OPTIONS = ['전체', ...CATEGORIES];

export function ItemListPage() {
  const { items, loading, error, refetch } = useItems();
  const [selectedCategory, setSelectedCategory] = useState('전체');
  const [keyword, setKeyword] = useState('');

  const handleCategoryClick = useCallback((category) => {
    setSelectedCategory(category);
  }, []);

  const filteredItems = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return items.filter((item) => {
      const matchCat = selectedCategory === '전체' || item.category === selectedCategory;
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.content.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [items, selectedCategory, keyword]);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">학습 노트 목록</h1>
          <p className="page-subtitle">
            카테고리 필터와 검색어 상태 변화에 따라 목록이 즉시 다시 렌더링됩니다.
          </p>
        </div>
        <Link to="/items/new">
          <Button variant="primary">+ 새 노트 등록</Button>
        </Link>
      </div>

      <div className="toolbar">
        <div className="filter-group" role="group" aria-label="카테고리 필터">
          {FILTER_OPTIONS.map((cat) => (
            <Button
              key={cat}
              size="sm"
              variant={selectedCategory === cat ? 'primary' : 'outline'}
              onClick={() => handleCategoryClick(cat)}
            >
              {cat}
            </Button>
          ))}
        </div>

        <Input
          id="search-items"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="제목·내용 검색..."
          className="search-input"
        />
      </div>

      {loading && <LoadingState message="노트 목록을 불러오는 중입니다..." />}
      {!loading && error && <ErrorState message={error} onRetry={refetch} />}
      {!loading && !error && filteredItems.length === 0 && (
        <EmptyState
          title="표시할 데이터가 없습니다."
          description={
            items.length === 0
              ? '등록된 노트가 없습니다. 새 노트를 작성해 보세요.'
              : '선택한 필터/검색 조건에 일치하는 노트가 없습니다.'
          }
          actionLabel={items.length === 0 ? '새 노트 작성' : undefined}
          actionTo={items.length === 0 ? '/items/new' : undefined}
        />
      )}
      {!loading && !error && filteredItems.length > 0 && <ItemList items={filteredItems} />}
    </div>
  );
}
