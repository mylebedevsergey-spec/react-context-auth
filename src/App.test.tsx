import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';
import { STORAGE_KEY } from './context/AuthContext';
import { useAuth } from './hooks/useAuth';

beforeEach(() => localStorage.clear());

test('гость видит форму входа и бейдж «Гость»', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Вход' })).toBeTruthy();
  expect(screen.getByTestId('badge').textContent).toBe('Гость');
  expect(screen.queryByTestId('greeting')).toBeNull();
});

test('после входа имя видят три компонента на разной глубине', () => {
  render(<App />);
  fireEvent.change(screen.getByPlaceholderText('Например, Сергей'), { target: { value: 'Сергей' } });
  fireEvent.click(screen.getByRole('button', { name: 'Войти' }));
  expect(screen.getByTestId('badge').textContent).toContain('Сергей');
  expect(screen.getByRole('heading', { name: 'Личный кабинет' })).toBeTruthy();
  expect(screen.getByTestId('greeting').textContent).toContain('Сергей');
  expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!).name).toBe('Сергей');
});

test('выход очищает пользователя и localStorage', () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ id: 1, name: 'Анна' }));
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Выйти' }));
  expect(screen.getByTestId('badge').textContent).toBe('Гость');
  expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
});

test('пользователь восстанавливается из localStorage при загрузке', () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ id: 7, name: 'Анна' }));
  render(<App />);
  expect(screen.getByTestId('greeting').textContent).toContain('Анна');
});

test('битая запись в localStorage не ломает приложение и удаляется', () => {
  localStorage.setItem(STORAGE_KEY, '{oops');
  render(<App />);
  expect(screen.getByTestId('badge').textContent).toBe('Гость');
  expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
});

test('useAuth вне AuthProvider бросает понятную ошибку', () => {
  function Orphan() {
    useAuth();
    return null;
  }
  const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
  expect(() => render(<Orphan />)).toThrow('useAuth нужно вызывать внутри <AuthProvider>');
  spy.mockRestore();
});
