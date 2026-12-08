import { NavLink, Outlet } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Button } from './Button';
import { Toast } from './Toast';

export function Layout({ appTitle = 'DevLog' }) {
  const { theme, toggleTheme, toasts, dismissToast } = useAppContext();

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="container header-inner">
          <NavLink to="/" className="brand">
            <span className="brand-accent">&lt;</span>
            {appTitle}
            <span className="brand-accent">/&gt;</span>
          </NavLink>

          <nav className="nav-links" aria-label="주 네비게이션">
            <NavLink to="/" end className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              홈
            </NavLink>
            <NavLink to="/items" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              노트 목록
            </NavLink>
            <NavLink to="/items/new" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              새 노트
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              구조 안내
            </NavLink>
          </nav>

          <Button variant="outline" size="sm" onClick={toggleTheme}>
            {theme === 'dark' ? '☀️ 라이트' : '🌙 다크'}
          </Button>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          <Outlet />
        </div>
      </main>

      <footer className="app-footer">
        <div className="container">
          &copy; 2026 {appTitle} SPA · React 18 + React Router + Supabase
        </div>
      </footer>

      <Toast toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
