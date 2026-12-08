import { Button } from './Button';

export function ErrorState({
  message = '요청에 실패했습니다. 다시 시도하세요.',
  onRetry,
}) {
  return (
    <div className="state-panel state-panel-error" role="alert">
      <p className="state-title">요청에 실패했습니다</p>
      <p className="state-desc">{message}</p>
      {onRetry && (
        <Button variant="primary" onClick={onRetry}>
          다시 시도
        </Button>
      )}
    </div>
  );
}
