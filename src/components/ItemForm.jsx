import { useState, useEffect } from 'react';
import { Input } from './Input';
import { Textarea } from './Textarea';
import { Select } from './Select';
import { Button } from './Button';
import { Card } from './Card';
import { Badge } from './Badge';
import { STATUS_VARIANT } from './ItemList';

export const CATEGORIES = ['React', 'Frontend', 'AI/SW', 'Backend', 'Etc'];
export const STATUSES = ['진행중', '완료', '복습필요'];

const DEFAULT_VALUES = {
  title: '',
  category: 'React',
  status: '진행중',
  summary: '',
  content: '',
};

export function ItemForm({
  initialValues = DEFAULT_VALUES,
  onSubmit,
  submitLabel = '저장하기',
  isSubmitting = false,
  serverError = '',
  onCancel,
}) {
  const [form, setForm] = useState({ ...DEFAULT_VALUES, ...initialValues });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm({ ...DEFAULT_VALUES, ...initialValues });
  }, [initialValues]);

  const handleChange = (field) => (event) => {
    const nextVal = event.target.value;
    setForm((prev) => ({ ...prev, [field]: nextVal }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.title.trim()) {
      nextErrors.title = '제목을 입력해 주세요.';
    } else if (form.title.trim().length < 2) {
      nextErrors.title = '제목은 2자 이상 입력해 주세요.';
    }
    if (!form.content.trim()) {
      nextErrors.content = '본문 내용을 입력해 주세요.';
    } else if (form.content.trim().length < 10) {
      nextErrors.content = '본문 내용은 10자 이상 입력해 주세요.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;
    await onSubmit(form);
  };

  return (
    <div className="form-grid">
      <Card>
        <form onSubmit={handleSubmit} noValidate>
          {serverError && (
            <div className="form-banner-error" role="alert">
              {serverError}
            </div>
          )}

          <Input
            id="item-title"
            label="제목"
            value={form.title}
            onChange={handleChange('title')}
            error={errors.title}
            placeholder="예: useEffect 의존성 배열 정리"
            required
          />

          <div className="form-row-2">
            <Select
              id="item-category"
              label="카테고리"
              value={form.category}
              onChange={handleChange('category')}
              options={CATEGORIES}
            />
            <Select
              id="item-status"
              label="진행 상태"
              value={form.status}
              onChange={handleChange('status')}
              options={STATUSES}
            />
          </div>

          <Input
            id="item-summary"
            label="한 줄 요약"
            value={form.summary}
            onChange={handleChange('summary')}
            placeholder="목록 카드에 표시될 짧은 요약 (선택)"
          />

          <Textarea
            id="item-content"
            label="상세 내용"
            value={form.content}
            onChange={handleChange('content')}
            error={errors.content}
            rows={7}
            placeholder="배운 핵심 개념, 코드 흐름, 트러블슈팅 내용을 10자 이상 작성하세요."
            required
          />

          <div className="detail-actions">
            <Button type="submit" variant="primary" loading={isSubmitting}>
              {isSubmitting ? '저장 중...' : submitLabel}
            </Button>
            {onCancel && (
              <Button type="button" variant="outline" disabled={isSubmitting} onClick={onCancel}>
                취소
              </Button>
            )}
          </div>
        </form>
      </Card>

      {/* 실시간 입력 미리보기 (입력값 변경 -> 렌더링 변화 흐름 시연) */}
      <Card>
        <p className="stat-label" style={{ marginBottom: '12px' }}>
          실시간 카드 미리보기 (Controlled Input)
        </p>
        <div className="item-card-head">
          <Badge variant="neutral">{form.category}</Badge>
          <Badge variant={STATUS_VARIANT[form.status] || 'primary'}>{form.status}</Badge>
        </div>
        <h3 className="item-card-title">
          {form.title.trim() || '여기에 제목이 실시간으로 표시됩니다'}
        </h3>
        <p className="item-card-summary">
          {form.summary.trim() || form.content.trim().slice(0, 90) || '요약 또는 본문을 입력하면 카드 미리보기가 즉시 업데이트됩니다.'}
        </p>
        <div className="item-card-foot">
          <span>본문 글자 수: {form.content.trim().length}자</span>
          <span>미리보기</span>
        </div>
      </Card>
    </div>
  );
}
