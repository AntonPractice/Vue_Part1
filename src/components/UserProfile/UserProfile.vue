<template>
  <v-card>
    <v-card-item>
      <template v-slot:prepend>
        <v-avatar color="primary" size="64">
          <v-icon size="36">mdi-account</v-icon>
        </v-avatar>
      </template>
      <v-card-title>{{ user.name }}</v-card-title>
      <v-card-subtitle>{{ user.email }}</v-card-subtitle>
    </v-card-item>
    <v-card-text>
      <v-chip :color="user.role === 'admin' ? 'error' : 'info'">
        Роль: {{ user.role === 'admin' ? 'Администратор' : 'Пользователь' }}
      </v-chip>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
import type { User } from '@/types';

defineProps<{
  user: User;
}>();
</script>