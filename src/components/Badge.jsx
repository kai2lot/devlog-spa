import { memo } from 'react';

export const Badge = memo(function Badge({ children, variant = 'primary' }) {
  return <span className={`badge badge-${variant}`}>{children}</span>;
});
