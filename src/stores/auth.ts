import { ref, computed } from 'vue';
import type { User } from '@/types';
import { currentUser as mockUser } from '@/mocks/currentUser';

const user = ref<User | null>(mockUser);

export function useAuth() {
  const isAuthenticated = computed(() => !!user.value);

  function login(credentials: { email: string; password: string }) {
    // Имитация логина
    user.value = mockUser;
  }

  function logout() {
    user.value = null;
  }

  return {
    user,
    isAuthenticated,
    login,
    logout,
  };
}