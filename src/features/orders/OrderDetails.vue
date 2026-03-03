<template>
  <v-card>
    <v-card-title>Заказ №{{ order.id }}</v-card-title>
    <v-card-subtitle>Дата: {{ order.date }} | Статус: {{ order.status }}</v-card-subtitle>
    <v-card-text>
      <v-list>
        <v-list-item
          v-for="item in order.items"
          :key="item.productId"
        >
          <v-list-item-title>{{ item.product.name }}</v-list-item-title>
          <v-list-item-subtitle>{{ item.quantity }} x ${{ item.product.price }}</v-list-item-subtitle>
          <template v-slot:append>
            <span>${{ item.product.price * item.quantity }}</span>
          </template>
        </v-list-item>
        <v-divider></v-divider>
        <v-list-item>
          <v-list-item-title><strong>Итого</strong></v-list-item-title>
          <template v-slot:append>
            <strong>${{ order.total }}</strong>
          </template>
        </v-list-item>
      </v-list>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
import type { Order } from '@/types';

defineProps<{
  order: Order;
}>();
</script>