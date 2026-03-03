<template>
  <v-app>
    <v-app-bar app color="primary" dark>
      <v-app-bar-title>Мой магазин</v-app-bar-title>

      <v-spacer></v-spacer>

      <v-btn @click="$emit('navigate', 'products')">Товары</v-btn>
      <v-btn @click="$emit('navigate', 'cart')">
        <v-badge :content="cartTotalItems" color="error" overlap>
          <v-icon>mdi-cart</v-icon>
        </v-badge>
      </v-btn>

      <template v-if="isAuthenticated">
        <v-menu offset-y>
          <template v-slot:activator="{ props }">
            <v-btn v-bind="props" text>
              {{ user?.name }}
              <v-icon right>mdi-chevron-down</v-icon>
            </v-btn>
          </template>
          <v-list>
            <v-list-item @click="$emit('navigate', 'profile')">
              <v-list-item-title>Профиль</v-list-item-title>
            </v-list-item>
            <v-list-item @click="logout">
              <v-list-item-title>Выйти</v-list-item-title>
            </v-list-item>
          </v-list>
        </v-menu>
      </template>
      <v-btn v-else @click="$emit('navigate', 'login')" text>Войти</v-btn>
    </v-app-bar>

    <v-main>
      <v-container fluid>
        <slot />
      </v-container>
    </v-main>

    <v-footer app>
      <v-col class="text-center" cols="12">
        &copy; {{ new Date().getFullYear() }} Мой магазин
      </v-col>
    </v-footer>
  </v-app>
</template>

<script setup lang="ts">
import { useAuth } from '@/stores/auth';
import { useCart } from '@/stores/cart';

defineEmits<{
  (e: 'navigate', page: string): void;
}>();

const { user, isAuthenticated, logout } = useAuth();
const { totalItems: cartTotalItems } = useCart();
</script>