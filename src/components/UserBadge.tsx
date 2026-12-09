import { useAuth } from '../hooks/useAuth';

// Глубина 2: App → Header → UserBadge
export function UserBadge() {
  const { user, logout } = useAuth();
  if (!user) return <span className="badge muted" data-testid="badge">Гость</span>;
  return (
    <span className="badge" data-testid="badge">
      {user.name}
      <button onClick={logout}>Выйти</button>
    </span>
  );
}
