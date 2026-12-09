import { useAuth } from '../hooks/useAuth';
import { Dashboard } from './Dashboard';
import { LoginForm } from './LoginForm';

// Глубина 2: условный рендеринг по user
export function Main() {
  const { user } = useAuth();
  return <main>{user ? <Dashboard /> : <LoginForm />}</main>;
}
