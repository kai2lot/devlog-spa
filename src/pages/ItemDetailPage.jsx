import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useItemDetail } from '../hooks/useItemDetail';
import { deleteItem } from '../lib/itemsApi';
import { useAppContext } from '../context/AppContext';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { STATUS_VARIANT } from '../components/ItemList';
import { LoadingState } from '../components/LoadingState';
import { ErrorState } from '../components/ErrorState';
import { EmptyState } from '../components/EmptyState';

export function ItemDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useAppContext();
  const { item, loading, error, refetch } = useItemDetail(id);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  const handleDelete = async () => {
    const confirmed = window.confirm('정말로 이 노트를 삭제하시겠습니까?');
    if (!confirmed) return;

    setIsDeleting(true);
    setDeleteError('');
    try {
      await deleteItem(id);
      showToast('노트가 삭제되었습니다.');
      navigate('/items');
    } catch (err) {
      const msg = err instanceof Error ? err.message : '삭제에 실패했습니다.';
      setDeleteError(msg);
      showToast(msg, 'error');
    } finally {
      setIsDeleting(false);
    }
  };

  if (loading) return <LoadingState message="노트 상세 정보를 불러오는 중입니다..." />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;
  if (!item) {
    return (
      <EmptyState
        title="해당 노트를 찾을 수 없습니다."
        description="삭제되었거나 존재하지 않는 노트 ID입니다."
        actionLabel="목록으로 돌아가기"
        actionTo="/items"
      />
    );
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="item-card-head" style={{ justifyContent: 'flex-start' }}>
            <Badge variant="neutral">{item.category}</Badge>
            <Badge variant={STATUS_VARIANT[item.status] || 'primary'}>{item.status}</Badge>
          </div>
          <h1 className="page-title">{item.title}</h1>
          <p className="page-subtitle">
            작성일: {item.created_at?.slice(0, 10)} · 수정일: {item.updated_at?.slice(0, 10)}
          </p>
        </div>
        <Link to="/items">
          <Button variant="outline">← 목록으로</Button>
        </Link>
      </div>

      <Card>
        {deleteError && (
          <div className="form-banner-error" role="alert">
            {deleteError}
          </div>
        )}
        {item.summary && (
          <p className="page-subtitle" style={{ fontWeight: 600 }}>
            요약: {item.summary}
          </p>
        )}
        <div className="detail-content">{item.content}</div>

        <div className="detail-actions">
          <Link to={`/items/${item.id}/edit`}>
            <Button variant="primary">수정하기</Button>
          </Link>
          <Button variant="danger" loading={isDeleting} onClick={handleDelete}>
            {isDeleting ? '삭제 중...' : '삭제하기'}
          </Button>
        </div>
      </Card>
    </div>
  );
}
