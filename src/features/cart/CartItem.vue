<template>
  <v-card class="mb-4">
    <v-row no-gutters>
      <v-col cols="3">
        <v-img
          :src="item.product.image || '/placeholder.png'"
          height="100"
          cover
        ></v-img>
      </v-col>
      <v-col cols="9">
        <v-card-title>{{ item.product.name }}</v-card-title>
        <v-card-subtitle>${{ item.product.price }} за шт.</v-card-subtitle>
        <v-card-text>
          <v-row align="center">
            <v-col cols="4">
              <v-text-field
                v-model.number="localQuantity"
                type="number"
                min="1"
                density="compact"
                hide-details
                @update:modelValue="updateQuantity"
              ></v-text-field>
            </v-col>
            <v-col cols="4">
              <strong>Итого: ${{ item.product.price * item.quantity }}</strong>
            </v-col>
            <v-col cols="4" class="text-right">
              <v-btn icon="mdi-delete" color="error" variant="text" @click="remove"></v-btn>
            </v-col>
          </v-row>
        </v-card-text>
      </v-col>
    </v-row>
  </v-card>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import type { CartItem } from '@/types';

const props = defineProps<{
  item: CartItem;
}>();

const emit = defineEmits<{
  (e: 'updateQuantity', productId: number, quantity: number): void;
  (e: 'remove', productId: number): void;
}>();

const localQuantity = ref(props.item.quantity);

watch(localQuantity, (newVal) => {
  emit('updateQuantity', props.item.productId, newVal);
});

function updateQuantity() {
  emit('updateQuantity', props.item.productId, localQuantity.value);
}

function remove() {
  emit('remove', props.item.productId);
}
</script>