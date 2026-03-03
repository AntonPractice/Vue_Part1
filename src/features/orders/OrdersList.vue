<template>
  <v-list>
    <v-list-item
      v-for="order in orders"
      :key="order.id"
      :title="`Заказ №${order.id}`"
      :subtitle="`Сумма: $${order.total} - Статус: ${order.status}`"
    >
      <template v-slot:prepend>
        <v-icon>mdi-package</v-icon>
      </template>
    </v-list-item>
  </v-list>
</template>

<script setup lang="ts">
import type { Order } from '@/types';

defineProps<{
  orders: Order[];
}>();
</script>