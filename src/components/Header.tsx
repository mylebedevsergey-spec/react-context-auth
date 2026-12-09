import { UserBadge } from './UserBadge';

export function Header() {
  return (
    <header className="header">
      <strong>AuthContext демо</strong>
      <UserBadge />
    </header>
  );
}
