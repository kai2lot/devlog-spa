import { memo } from 'react';
import { Link } from 'react-router-dom';
import { Card } from './Card';
import { Badge } from './Badge';

export const STATUS_VARIANT = {
  완료: 'success',
  진행중: 'primary',
  복습필요: 'amber',
};

const ItemCard = memo(function ItemCard({ item }) {
  const dateText = item.created_at ? item.created_at.slice(0, 10) : '';
  return (
    <Link to={`/items/${item.id}`}>
      <Card hoverable>
        <div className="item-card-head">
          <Badge variant="neutral">{item.category}</Badge>
          <Badge variant={STATUS_VARIANT[item.status] || 'primary'}>{item.status}</Badge>
        </div>
        <h3 className="item-card-title">{item.title}</h3>
        <p className="item-card-summary">
          {item.summary || item.content.slice(0, 80)}
        </p>
        <div className="item-card-foot">
          <span>{dateText}</span>
          <span>상세 보기 →</span>
        </div>
      </Card>
    </Link>
  );
});

export function ItemList({ items }) {
  return (
    <div className="items-grid">
      {items.map((item) => (
        <ItemCard key={item.id} item={item} />
      ))}
    </div>
  );
}
