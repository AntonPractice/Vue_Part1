<template>
  <v-list>
    <v-list-item
      v-for="user in users"
      :key="user.id"
      :title="user.name"
      :subtitle="user.email"
    >
      <template v-slot:prepend>
        <v-icon>mdi-account</v-icon>
      </template>
      <template v-slot:append>
        <v-chip :color="user.role === 'admin' ? 'error' : 'info'" size="small">
          {{ user.role === 'admin' ? 'Админ' : 'Пользователь' }}
        </v-chip>
      </template>
    </v-list-item>
  </v-list>
</template>

<script setup lang="ts">
import type { User } from '@/types';

defineProps<{
  users: User[];
}>();
</script>