<template>
  <v-container v-if="product">
    <v-btn @click="$emit('navigate', 'products')" class="mb-4">
      <v-icon left>mdi-arrow-left</v-icon> Назад к товарам
    </v-btn>
    <v-row>
      <v-col cols="12" md="6">
        <v-img
          :src="product.image || '/placeholder.png'"
          height="400"
          cover
          class="rounded-lg"
        ></v-img>
      </v-col>
      <v-col cols="12" md="6">
        <h1 class="text-h3 mb-2">{{ product.name }}</h1>
        <div class="text-h4 mb-4">${{ product.price }}</div>
        <v-divider class="my-4"></v-divider>
        <p class="text-body-1 mb-6">{{ product.description }}</p>
        <v-btn
          color="primary"
          size="large"
          @click="addToCart"
          :disabled="!isAuthenticated"
        >
          <v-icon left>mdi-cart</v-icon>
          В корзину
        </v-btn>
        <v-alert
          v-if="!isAuthenticated"
          type="info"
          variant="tonal"
          class="mt-4"
        >
          Пожалуйста, <a href="#" @click.prevent="$emit('navigate', 'login')">войдите</a>, чтобы добавить товар в корзину.
        </v-alert>
      </v-col>
    </v-row>
  </v-container>
  <v-container v-else>
    <v-alert type="error" variant="tonal">Товар не найден</v-alert>
    <v-btn @click="$emit('navigate', 'products')" class="mt-4">Назад к товарам</v-btn>
  </v-container>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { products } from '@/mocks/products';
import { useCart } from '@/stores/cart';
import { useAuth } from '@/stores/auth';

const props = defineProps<{
  productId?: number | null;
}>();

defineEmits<{
  (e: 'navigate', page: string): void;
}>();

const product = computed(() => {
  if (!props.productId) return undefined;
  return products.find(p => p.id === props.productId);
});

const { addToCart: addToCartStore } = useCart();
const { isAuthenticated } = useAuth();

function addToCart() {
  if (product.value) addToCartStore(product.value);
}
</script>