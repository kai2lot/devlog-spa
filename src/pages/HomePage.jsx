import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useItems } from '../hooks/useItems';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { ItemList } from '../components/ItemList';
import { LoadingState } from '../components/LoadingState';
import { ErrorState } from '../components/ErrorState';
import { EmptyState } from '../components/EmptyState';

export function HomePage() {
  const { items, loading, error, refetch } = useItems();

  const stats = useMemo(() => {
    const total = items.length;
    const done = items.filter((item) => item.status === '완료').length;
    const inProgress = items.filter((item) => item.status === '진행중').length;
    return { total, done, inProgress };
  }, [items]);

  const recentItems = useMemo(() => items.slice(0, 3), [items]);

  return (
    <div>
      <Card className="hero-box">
        <Badge variant="primary">REACT 18 · SPA · SUPABASE CRUD</Badge>
        <h1 className="hero-title">
          버튼 누르면 화면이 스르륵 바뀌는
          <br />
          DevLog 학습·프로젝트 노트 SPA
        </h1>
        <p className="page-subtitle">
          React Router 기반 6개 페이지 라우팅, 재사용 컴포넌트 설계, 커스텀 훅,
          Supabase 원격 CRUD 및 일관된 로딩/에러/빈 상태 UI를 한눈에 확인하세요.
        </p>
        <div className="hero-actions">
          <Link to="/items">
            <Button variant="primary">노트 목록 보기</Button>
          </Link>
          <Link to="/items/new">
            <Button variant="outline">+ 새 노트 작성</Button>
          </Link>
        </div>
      </Card>

      <div className="stats-grid">
        <Card>
          <p className="stat-value">{loading ? '-' : stats.total}</p>
          <p className="stat-label">전체 학습 노트</p>
        </Card>
        <Card>
          <p className="stat-value">{loading ? '-' : stats.inProgress}</p>
          <p className="stat-label">진행 중 노트</p>
        </Card>
        <Card>
          <p className="stat-value">{loading ? '-' : stats.done}</p>
          <p className="stat-label">완료된 노트</p>
        </Card>
      </div>

      <div className="page-header">
        <div>
          <h2 className="page-title">최근 등록된 노트</h2>
          <p className="page-subtitle">Supabase 원격 DB에서 실시간으로 불러온 최신 3개 항목입니다.</p>
        </div>
        <Link to="/items">
          <Button variant="outline" size="sm">
            전체 보기 →
          </Button>
        </Link>
      </div>

      {loading && <LoadingState message="최근 학습 노트를 불러오는 중입니다..." />}
      {!loading && error && <ErrorState message={error} onRetry={refetch} />}
      {!loading && !error && recentItems.length === 0 && (
        <EmptyState
          title="표시할 데이터가 없습니다."
          description="아직 등록된 노트가 없습니다. 첫 번째 학습 노트를 작성해 보세요!"
          actionLabel="새 노트 작성"
          actionTo="/items/new"
        />
      )}
      {!loading && !error && recentItems.length > 0 && <ItemList items={recentItems} />}
    </div>
  );
}
