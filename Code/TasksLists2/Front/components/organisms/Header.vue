<template>
    <div class="app-header">
        <span>Список задач</span>
        <span>{{ isAuthenticated ? user?.email : 'Не авторизован' }}</span>
    </div>
</template>

<script setup lang="ts">
import { useAuth } from '@/composables/useAuth';
const {isAuthenticated, user} = useAuth();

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
</style>
