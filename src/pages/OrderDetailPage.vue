<template>
  <v-container v-if="order">
    <OrderDetails :order="order" />
  </v-container>
  <v-container v-else>
    <v-alert type="error" variant="tonal">Order not found</v-alert>
  </v-container>
</template>

<script setup lang="ts">
import { useOrders } from '@/stores/orders';
import OrderDetails from '@/features/orders/OrderDetails.vue';

const { orders } = useOrders();
// В будущем orderId будет передаваться через пропс, пока берём первый
const order = orders.value[0];
</script>