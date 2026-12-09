import { useState, type FormEvent } from 'react';
import { useAuth } from '../hooks/useAuth';

// Глубина 3: App → Main → LoginForm
export function LoginForm() {
  const { login } = useAuth();
  const [name, setName] = useState('');

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    login(name);
    setName('');
  };

  return (
    <form onSubmit={submit} className="card">
      <h2>Вход</h2>
      <label>
        Имя
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Например, Сергей" />
      </label>
      <button type="submit" disabled={!name.trim()}>
        Войти
      </button>
    </form>
  );
}
