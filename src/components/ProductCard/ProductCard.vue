<template>
  <v-card elevation="2" class="product-card" @click="$emit('view-product', product.id)">
    <v-img
      :src="product.image || '/placeholder.png'"
      height="150"
      cover
    ></v-img>
    <v-card-title>{{ product.name }}</v-card-title>
    <v-card-subtitle>${{ product.price }}</v-card-subtitle>
    <v-card-text>{{ product.description }}</v-card-text>
    <v-card-actions>
      <v-btn color="primary" block @click.stop="addToCart">Купить</v-btn>
    </v-card-actions>
  </v-card>
</template>

<script setup lang="ts">
import type { Product } from '@/types';
import { useCart } from '@/stores/cart';

const props = defineProps<{
  product: Product;
}>();

defineEmits<{
  (e: 'view-product', productId: number): void;
}>();

const { addToCart: addToCartStore } = useCart();

function addToCart() {
  addToCartStore(props.product);
}
</script>

<style scoped lang="scss">
.product-card {
  max-width: 300px;
  margin: 0 auto;
  cursor: pointer;
}
</style>