<template>
  <v-container>
    <v-row justify="space-between" align="center">
      <v-col>
        <h1 class="text-h3">Управление товарами</h1>
      </v-col>
      <v-col cols="auto">
        <v-btn color="primary" @click="isModalOpen = true">
          <v-icon left>mdi-plus</v-icon> Добавить товар
        </v-btn>
      </v-col>
    </v-row>

    <AddProductModal
      :is-open="isModalOpen"
      @close="isModalOpen = false"
      @add="addProduct"
    />

    <ProductList :products="products" />
  </v-container>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import ProductList from '@/components/ProductList/ProductList.vue';
import AddProductModal from '@/components/AddProductModal/AddProductModal.vue';
import { products as mockProducts } from '@/mocks/products';
import type { Product } from '@/types';

const products = ref(mockProducts);
const isModalOpen = ref(false);

function addProduct(product: Omit<Product, 'id'>) {
  const newId = Math.max(...products.value.map(p => p.id)) + 1;
  products.value.push({ id: newId, ...product });
}
</script>