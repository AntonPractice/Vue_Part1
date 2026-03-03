<template>
  <v-card>
    <v-card-title>Итого</v-card-title>
    <v-card-text>
      <v-list>
        <v-list-item>
          <v-list-item-title>Общая сумма</v-list-item-title>
          <v-list-item-action>
            <strong>${{ totalPrice }}</strong>
          </v-list-item-action>
        </v-list-item>
      </v-list>
    </v-card-text>
    <v-card-actions>
      <v-btn color="success" block @click="checkout">Перейти к оформлению</v-btn>
    </v-card-actions>
  </v-card>
</template>

<script setup lang="ts">
defineProps<{
  totalPrice: number;
}>();

const emit = defineEmits<{
  (e: 'checkout'): void;
}>();

function checkout() {
  emit('checkout');
}
</script>