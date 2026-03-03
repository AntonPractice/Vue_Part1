<template>
  <v-container>
    <v-row>
      <v-col
        v-for="product in products"
        :key="product.id"
        cols="12"
        sm="6"
        md="4"
        lg="3"
      >
        <ProductCard 
          :product="product" 
          @view-product="$emit('view-product', product.id)"
        />
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import type { Product } from '@/types';
import ProductCard from '@/components/ProductCard/ProductCard.vue';

defineProps<{
  products: Product[];
}>();

defineEmits<{
  (e: 'view-product', productId: number): void
}>();
</script>