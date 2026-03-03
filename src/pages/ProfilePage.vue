<template>
  <v-container v-if="isAuthenticated && user">
    <h1 class="text-h3 mb-6">Профиль</h1>
    <UserProfile :user="user" />
  </v-container>
  <v-container v-else>
    <v-alert type="warning" variant="tonal">
      Пожалуйста, войдите, чтобы просмотреть профиль.
    </v-alert>
  </v-container>
</template>

<script setup lang="ts">
import UserProfile from '@/components/UserProfile/UserProfile.vue';
import { useAuth } from '@/stores/auth';

const { user, isAuthenticated } = useAuth();
</script>