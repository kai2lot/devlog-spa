export function LoadingState({ message = '데이터를 불러오는 중입니다...' }) {
  return (
    <div className="state-panel" role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true" />
      <p className="state-title">로딩 중</p>
      <p className="state-desc">{message}</p>
    </div>
  );
}
