import { defineStore } from "pinia";

export const useUserStore = defineStore("user", () => {
  const user = ref<{ email: string } | null>(null);
  const isAuthenticated = computed(() => !!user.value);

  const setUser = (email: string) => {
    user.value = { email };
  };

  const logout = () => {
    user.value = null;
  };

  return {
    user,
    isAuthenticated,
    setUser,
    logout,
  };
});
