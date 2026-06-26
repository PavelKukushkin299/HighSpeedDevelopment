import { useUserStore } from '~/stores/user';
import { useAsyncRequest } from './useAsyncRequest';

export const useAuth = () => {
  const userStore = useUserStore();

  const { loading, load: login } = useAsyncRequest(
    async (email: string, password: string) => {
      // Имитация задержки
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Моковая проверка
      if (password.length < 3) {
        throw new Error('Пароль слишком короткий');
      }

      userStore.setUser(email);
    },
  );

  return {
    login,
    loading: readonly(loading),
    user: computed(() => userStore.user),
    isAuthenticated: computed(() => userStore.isAuthenticated),
    logout: () => userStore.logout(),
  };
};
