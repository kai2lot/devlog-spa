import { Link } from 'react-router-dom';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

export function NotFoundPage() {
  return (
    <Card className="state-panel">
      <p className="stat-value">404</p>
      <h1 className="state-title">페이지를 찾을 수 없습니다</h1>
      <p className="state-desc">
        요청하신 주소가 잘못되었거나 이동된 페이지입니다. 아래 버튼으로 돌아가세요.
      </p>
      <div className="detail-actions" style={{ justifyContent: 'center' }}>
        <Link to="/">
          <Button variant="primary">홈으로 이동</Button>
        </Link>
        <Link to="/items">
          <Button variant="outline">노트 목록 보기</Button>
        </Link>
      </div>
    </Card>
  );
}
