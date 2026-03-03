<template>
  <v-dialog v-model="localIsOpen" max-width="500">
    <v-card>
      <v-card-title>Редактировать пользователя</v-card-title>
      <v-card-text>
        <v-form ref="form" v-model="valid" @submit.prevent="save">
          <v-text-field
            v-model="editedUser.name"
            label="Имя"
            :rules="[v => !!v || 'Имя обязательно']"
            required
          ></v-text-field>
          <v-text-field
            v-model="editedUser.email"
            label="Эл. почта"
            type="email"
            :rules="[v => !!v || 'Email обязателен']"
            required
          ></v-text-field>
          <v-select
            v-model="editedUser.role"
            :items="['admin', 'user']"
            :item-title="roleTitle"
            label="Роль"
            required
          ></v-select>
        </v-form>
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="primary" variant="text" @click="close">Отмена</v-btn>
        <v-btn color="primary" @click="save" :disabled="!valid">Сохранить</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, watch } from 'vue';
import type { User } from '@/types';

const props = defineProps<{
  isOpen: boolean;
  user: User | null;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
  (e: 'save', user: User): void;
}>();

const localIsOpen = ref(props.isOpen);
watch(() => props.isOpen, (val) => localIsOpen.value = val);
watch(localIsOpen, (val) => { if (!val) emit('close'); });

const valid = ref(false);
const editedUser = reactive<User>({
  id: 0,
  name: '',
  email: '',
  role: 'user',
});

watch(() => props.user, (newUser) => {
  if (newUser) {
    Object.assign(editedUser, newUser);
  }
}, { immediate: true });

function roleTitle(role: string) {
  return role === 'admin' ? 'Администратор' : 'Пользователь';
}

function close() {
  localIsOpen.value = false;
}

function save() {
  if (valid.value) {
    emit('save', { ...editedUser });
    close();
  }
}
</script>