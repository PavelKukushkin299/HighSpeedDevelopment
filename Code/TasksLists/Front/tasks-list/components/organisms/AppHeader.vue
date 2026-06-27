<template>
  <header class="app-header">
    <span>TaskManager</span>
    <span>
      {{ isAuthenticated ? `${user?.email}` : 'Не авторизован' }}
    </span>
  </header>
</template>

<script setup lang="ts">
import { useAuth } from '@/composables/useAuth';

const { user, isAuthenticated } = useAuth();
</script>

<style scoped>
.app-header {
  display: flex;
  justify-content: space-between;
  padding: 1rem 2rem;
  background: #fff;
  border-bottom: 1px solid #e9edf2;
  font-weight: bold;
}
</style>