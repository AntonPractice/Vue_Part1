<template>
  <v-container>
    <h2 class="text-h4 mb-4">Корзина</h2>
    <v-row v-if="items.length">
      <v-col cols="12" md="8">
        <CartItem
          v-for="item in items"
          :key="item.productId"
          :item="item"
          @update-quantity="updateQuantity"
          @remove="removeFromCart"
        />
      </v-col>
      <v-col cols="12" md="4">
        <CartSummary :total-price="totalPrice" @checkout="checkout" />
      </v-col>
    </v-row>
    <v-alert v-else type="info" variant="tonal">
      Ваша корзина пуста.
    </v-alert>
  </v-container>
</template>

<script setup lang="ts">
import { useCart } from '@/stores/cart';
import CartItem from './CartItem.vue';
import CartSummary from './CartSummary.vue';

const { items, totalPrice, updateQuantity, removeFromCart } = useCart();

function checkout() {
  alert('Оформление заказа (в разработке)');
}
</script>