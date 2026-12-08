import { Link } from 'react-router-dom';
import { Button } from './Button';

export function EmptyState({
  title = '표시할 데이터가 없습니다.',
  description = '새로운 학습 노트를 등록해 첫 기록을 시작해 보세요.',
  actionLabel,
  actionTo,
}) {
  return (
    <div className="state-panel">
      <p className="state-title">{title}</p>
      <p className="state-desc">{description}</p>
      {actionLabel && actionTo && (
        <Link to={actionTo}>
          <Button variant="primary">{actionLabel}</Button>
        </Link>
      )}
    </div>
  );
}
