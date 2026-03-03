<template>
  <v-dialog v-model="localIsOpen" max-width="500">
    <v-card>
      <v-card-title>Добавить товар</v-card-title>
      <v-card-text>
        <v-form @submit.prevent="handleSubmit">
          <v-text-field
            v-model="form.name"
            label="Название"
            required
          ></v-text-field>
          <v-text-field
            v-model.number="form.price"
            label="Цена"
            type="number"
            required
          ></v-text-field>
          <v-textarea
            v-model="form.description"
            label="Описание"
          ></v-textarea>
          <v-text-field
            v-model="form.image"
            label="URL изображения"
          ></v-text-field>
        </v-form>
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="primary" variant="text" @click="close">Отмена</v-btn>
        <v-btn color="primary" @click="handleSubmit">Добавить</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, watch } from 'vue';
import type { Product } from '@/types';

const props = defineProps<{
  isOpen: boolean;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
  (e: 'add', product: Omit<Product, 'id'>): void;
}>();

const localIsOpen = ref(props.isOpen);
watch(() => props.isOpen, (val) => localIsOpen.value = val);
watch(localIsOpen, (val) => { if (!val) emit('close'); });

const form = reactive({
  name: '',
  price: 0,
  description: '',
  image: '',
});

function close() {
  localIsOpen.value = false;
  resetForm();
}

function resetForm() {
  form.name = '';
  form.price = 0;
  form.description = '';
  form.image = '';
}

function handleSubmit() {
  emit('add', { ...form });
  close();
}
</script>