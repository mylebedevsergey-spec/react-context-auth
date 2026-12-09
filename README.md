# AuthContext на React 18 и TypeScript

Тема 2.5, Context API. Живая страница https://mylebedevsergey-spec.github.io/react-context-auth/

| Требование | Где |
|---|---|
| Типизированный контекст `user`, `login(name)`, `logout()` | `src/context/AuthContext.tsx` |
| `AuthProvider` на `useState`, значение через `value` | `src/context/AuthContext.tsx` |
| `useAuth` с ошибкой вне Provider | `src/hooks/useAuth.ts` |
| Без prop drilling, `useAuth` на глубине 2, 3 и 5 | `UserBadge`, `Main` и `LoginForm`, `Greeting` |
| Условный рендеринг по `user` | `Main`, `UserBadge`, `Greeting` |
| Восстановление из localStorage в `useEffect` | `src/context/AuthContext.tsx` |

`Dashboard` и `Profile` лежат между `Main` и `Greeting` и ничего не передают через props.

```bash
npm install
npm run dev     # разработка
npm test        # 6 тестов Vitest
npm run build   # tsc --noEmit и сборка
```
