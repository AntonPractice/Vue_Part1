import { useAuth } from '@/stores/auth';
import { computed } from 'vue';

export function useProtectedRoute() {
  const { isAuthenticated } = useAuth();
  return {
    isAllowed: isAuthenticated,
  };
}