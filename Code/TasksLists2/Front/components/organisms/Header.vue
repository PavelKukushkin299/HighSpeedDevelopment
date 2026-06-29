<template>
  <div class="app-header">
    <span>Список задач</span>
    <span>{{ isAuthenticated ? user?.email : "Не авторизован" }}</span>
    <span class="btn-btn-logout-wrap">
      <UiButton
        class="btn-btn-logout"
        :disabled="!isAuthenticated"
        :full-width="false"
        @click="handleLogoutClick"
        :height="25"
      >
        Выйти
      </UiButton>
    </span>
  </div>
</template>

<script setup lang="ts">
import { useAuth } from "@/composables/useAuth";
const { isAuthenticated, user, logout } = useAuth();

const handleLogoutClick = () => {
  logout();
};
</script>

<style scoped lang="scss">
.app-header {
  display: flex;
  justify-content: space-between;
  padding: 1rem 2rem;
  background: #fff;
  border-bottom: 1px solid #e9edf2;
  font-weight: bold;
}

.btn-btn-logout-wrap {
  margin-top: -7px;
}

.btn-btn-logout {
  font-weight: 100;
  font-size: 12px;
}
</style>
