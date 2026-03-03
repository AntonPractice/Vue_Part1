import { ref } from 'vue';
import type { Order } from '@/types';

const orders = ref<Order[]>([]);

export function useOrders() {
  function addOrder(order: Order) {
    orders.value.push(order);
  }

  return {
    orders,
    addOrder,
  };
}