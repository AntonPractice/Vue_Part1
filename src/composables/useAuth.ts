import { useAuth as useAuthStore } from '@/stores/auth';

export function useAuth() {
  return useAuthStore();
}