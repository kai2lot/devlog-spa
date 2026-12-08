export function Card({ children, hoverable = false, className = '', onClick }) {
  return (
    <article
      className={`card ${hoverable ? 'card-hoverable' : ''} ${className}`.trim()}
      onClick={onClick}
    >
      {children}
    </article>
  );
}
