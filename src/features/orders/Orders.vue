<template>
  <v-container>
    <h2 class="text-h4 mb-4">Заказы</h2>
    <OrdersList :orders="orders" />
  </v-container>
</template>

<script setup lang="ts">
import { useOrders } from '@/stores/orders';
import OrdersList from './OrdersList.vue';

const { orders } = useOrders();
</script>