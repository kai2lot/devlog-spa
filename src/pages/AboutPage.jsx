import { Link } from 'react-router-dom';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';

const ARCHITECTURE_CARDS = [
  {
    tag: '01. 컴포넌트 분리',
    title: '페이지 컴포넌트 vs 재사용 UI 컴포넌트 (13종)',
    desc: 'Button, Input, Textarea, Select, Card, Badge, LoadingState, ErrorState, EmptyState, Toast, Layout, ItemList, ItemForm을 UI 계층으로 분리하고, 페이지는 데이터 흐름과 조합에 집중합니다.',
  },
  {
    tag: '02. Props & State 흐름',
    title: '단방향 데이터 흐름과 상태 끌어올리기',
    desc: '목록/상세 원격 데이터는 커스텀 훅(useItems, useItemDetail)에서 관리해 props로 하향 전달하고, 테마·토스트 알림은 AppContext 전역 상태로 공유합니다.',
  },
  {
    tag: '03. useEffect & 비동기 상태',
    title: '로딩 · 성공 · 에러 · 빈 상태 통일 패턴',
    desc: 'useEffect가 마운트 및 id 변경 시 Supabase API를 호출하며, 모든 핵심 화면이 동일한 LoadingState, ErrorState(재시도), EmptyState 컴포넌트를 사용합니다.',
  },
  {
    tag: '04. 성능 최적화 (Bonus)',
    title: 'useMemo · useCallback · React.memo 적용',
    desc: '검색·카테고리 필터링과 대시보드 통계에 useMemo, API/이벤트 핸들러에 useCallback, 반복 카드(ItemCard·Badge)에 React.memo를 적용해 불필요한 리렌더링을 줄였습니다.',
  },
];

export function AboutPage() {
  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">React SPA 아키텍처 &amp; 상태 흐름 안내</h1>
          <p className="page-subtitle">
            라우팅 → 컴포넌트 → 상태 → 이벤트 → 렌더링이 어떻게 연결되는지 정리했습니다.
          </p>
        </div>
        <Link to="/items">
          <Button variant="primary">노트 목록 보러 가기</Button>
        </Link>
      </div>

      <div className="items-grid">
        {ARCHITECTURE_CARDS.map((card) => (
          <Card key={card.tag}>
            <Badge variant="primary">{card.tag}</Badge>
            <h2 className="item-card-title" style={{ marginTop: '10px' }}>
              {card.title}
            </h2>
            <p className="item-card-summary" style={{ marginBottom: 0 }}>
              {card.desc}
            </p>
          </Card>
        ))}
      </div>
    </div>
  );
}
