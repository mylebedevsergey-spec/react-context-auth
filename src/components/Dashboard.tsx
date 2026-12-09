import { Profile } from './Profile';

// Промежуточный компонент: ничего не знает о пользователе и не передаёт его через props
export function Dashboard() {
  return (
    <section className="card">
      <h2>Личный кабинет</h2>
      <Profile />
    </section>
  );
}
