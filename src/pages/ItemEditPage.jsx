import { useState, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useItemDetail } from '../hooks/useItemDetail';
import { updateItem } from '../lib/itemsApi';
import { useAppContext } from '../context/AppContext';
import { ItemForm } from '../components/ItemForm';
import { LoadingState } from '../components/LoadingState';
import { ErrorState } from '../components/ErrorState';
import { EmptyState } from '../components/EmptyState';

export function ItemEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useAppContext();
  const { item, loading, error, refetch } = useItemDetail(id);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  const initialValues = useMemo(
    () =>
      item
        ? {
            title: item.title,
            category: item.category,
            status: item.status,
            summary: item.summary || '',
            content: item.content,
          }
        : undefined,
    [item]
  );

  const handleUpdate = async (values) => {
    setIsSubmitting(true);
    setServerError('');
    try {
      await updateItem(id, values);
      showToast('노트가 성공적으로 수정되었습니다.');
      navigate(`/items/${id}`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : '수정에 실패했습니다. 다시 시도하세요.';
      setServerError(msg);
      showToast(msg, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <LoadingState message="수정할 노트 데이터를 불러오는 중입니다..." />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;
  if (!item) {
    return (
      <EmptyState
        title="수정할 노트를 찾을 수 없습니다."
        description="존재하지 않거나 이미 삭제된 노트입니다."
        actionLabel="목록으로 이동"
        actionTo="/items"
      />
    );
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">학습 노트 수정</h1>
          <p className="page-subtitle">등록 화면과 동일한 ItemForm 컴포넌트를 재사용합니다.</p>
        </div>
      </div>

      <ItemForm
        initialValues={initialValues}
        submitLabel="수정 내용 저장"
        isSubmitting={isSubmitting}
        serverError={serverError}
        onSubmit={handleUpdate}
        onCancel={() => navigate(`/items/${id}`)}
      />
    </div>
  );
}
