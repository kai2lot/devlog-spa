import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createItem } from '../lib/itemsApi';
import { useAppContext } from '../context/AppContext';
import { ItemForm } from '../components/ItemForm';

export function ItemCreatePage() {
  const navigate = useNavigate();
  const { showToast } = useAppContext();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  const handleCreate = async (values) => {
    setIsSubmitting(true);
    setServerError('');
    try {
      const created = await createItem(values);
      showToast('새 학습 노트가 저장되었습니다.');
      navigate(`/items/${created.id}`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : '저장에 실패했습니다. 다시 시도하세요.';
      setServerError(msg);
      showToast(msg, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">새 학습 노트 작성</h1>
          <p className="page-subtitle">
            필수값 검증, 실시간 카드 미리보기, 제출 중 로딩 상태를 확인할 수 있습니다.
          </p>
        </div>
      </div>

      <ItemForm
        submitLabel="노트 등록하기"
        isSubmitting={isSubmitting}
        serverError={serverError}
        onSubmit={handleCreate}
        onCancel={() => navigate('/items')}
      />
    </div>
  );
}
