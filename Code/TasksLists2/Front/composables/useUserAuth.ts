import { useUserStore } from "@/stores/user";
import { useAsyncRequest } from "@/composables/useAsyncRequest";

export const useAuth = () => {
  const userStore = useUserStore();

  const {
    loading,
    error,
    load: login,
  } = useAsyncRequest(async (email: unknown, password: unknown) => {
    // Имитация задержки
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Моковая проверка
    if ((password as string).length < 5) {
      throw new Error("Пароль слишком короткий");
    }

    userStore.setUser(email as string);
  });

  return {
    login,
    loading: readonly(loading),
    error: readonly(error),
    user: computed(() => userStore.user),
    isAuthenticated: computed(() => userStore.isAuthenticated),
    logout: () => userStore.logout(),
  };
};
