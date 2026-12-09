import { useAuth } from '../hooks/useAuth';

// Глубина 5: App → Main → Dashboard → Profile → Greeting
export function Greeting() {
  const { user } = useAuth();
  if (!user) return null;
  return (
    <p data-testid="greeting">
      Здравствуйте, {user.name}! Ваш id {user.id}. Обновите страницу, вход сохранится.
    </p>
  );
}
