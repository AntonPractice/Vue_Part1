<template>
  <v-container>
    <h1 class="text-h3 mb-6">Товары</h1>

    <v-row class="mb-4">
      <v-col cols="12" md="4">
        <v-text-field
          v-model="search"
          label="Поиск по названию"
          prepend-inner-icon="mdi-magnify"
          clearable
        ></v-text-field>
      </v-col>
      <v-col cols="12" md="3">
        <v-text-field
          v-model.number="minPrice"
          label="Мин. цена"
          type="number"
          prepend-inner-icon="mdi-currency-usd"
        ></v-text-field>
      </v-col>
      <v-col cols="12" md="3">
        <v-text-field
          v-model.number="maxPrice"
          label="Макс. цена"
          type="number"
          prepend-inner-icon="mdi-currency-usd"
        ></v-text-field>
      </v-col>
      <v-col cols="12" md="2">
        <v-btn @click="resetFilters" color="secondary">Сбросить</v-btn>
      </v-col>
    </v-row>

    <ProductList :products="filteredProducts" @view-product="$emit('view-product', $event)" />
  </v-container>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import ProductList from '@/components/ProductList/ProductList.vue';
import { products } from '@/mocks/products';

defineEmits<{
  (e: 'view-product', productId: number): void;
}>();

const search = ref('');
const minPrice = ref<number | null>(null);
const maxPrice = ref<number | null>(null);

const filteredProducts = computed(() => {
  return products.filter(product => {
    if (search.value && !product.name.toLowerCase().includes(search.value.toLowerCase())) {
      return false;
    }
    if (minPrice.value !== null && product.price < minPrice.value) {
      return false;
    }
    if (maxPrice.value !== null && product.price > maxPrice.value) {
      return false;
    }
    return true;
  });
});

function resetFilters() {
  search.value = '';
  minPrice.value = null;
  maxPrice.value = null;
}
</script>