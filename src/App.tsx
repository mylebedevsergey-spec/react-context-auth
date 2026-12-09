import { AuthProvider } from './context/AuthContext';
import { Header } from './components/Header';
import { Main } from './components/Main';

export default function App() {
  return (
    <AuthProvider>
      <Header />
      <Main />
    </AuthProvider>
  );
}
