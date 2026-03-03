<template>
  <v-container>
    <h1 class="text-h3 mb-6">Управление пользователями</h1>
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
          <v-btn icon size="small" @click="editUser(user)">
            <v-icon>mdi-pencil</v-icon>
          </v-btn>
        </template>
      </v-list-item>
    </v-list>

    <EditUserDialog
      :is-open="isEditDialogOpen"
      :user="selectedUser"
      @close="isEditDialogOpen = false"
      @save="updateUser"
    />
  </v-container>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import EditUserDialog from '@/components/EditUserDialog.vue';
import { users as mockUsers } from '@/mocks/users';
import type { User } from '@/types';

const users = ref<User[]>([...mockUsers]);
const isEditDialogOpen = ref(false);
const selectedUser = ref<User | null>(null);

function editUser(user: User) {
  selectedUser.value = user;
  isEditDialogOpen.value = true;
}

function updateUser(updatedUser: User) {
  const index = users.value.findIndex(u => u.id === updatedUser.id);
  if (index !== -1) {
    users.value[index] = updatedUser;
  }
}
</script>