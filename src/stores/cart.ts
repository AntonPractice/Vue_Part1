import { ref, computed } from 'vue';
import type { CartItem, Product } from '@/types';
import { storage } from '@/utils/storage';

const CART_STORAGE_KEY = 'cart';
const items = ref<CartItem[]>(storage.getItem<CartItem[]>(CART_STORAGE_KEY) || []);

function saveCart() {
  storage.setItem(CART_STORAGE_KEY, items.value);
}

export function useCart() {
  function addToCart(product: Product, quantity: number = 1) {
    const existing = items.value.find(item => item.productId === product.id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      items.value.push({ productId: product.id, quantity, product });
    }
    saveCart();
  }

  function removeFromCart(productId: number) {
    items.value = items.value.filter(item => item.productId !== productId);
    saveCart();
  }

  function updateQuantity(productId: number, quantity: number) {
    const item = items.value.find(item => item.productId === productId);
    if (item) {
      item.quantity = quantity;
      if (quantity <= 0) {
        removeFromCart(productId);
      } else {
        saveCart();
      }
    }
  }

  function clearCart() {
    items.value = [];
    saveCart();
  }

  const totalItems = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0));
  const totalPrice = computed(() => items.value.reduce((sum, item) => sum + item.product.price * item.quantity, 0));

  return {
    items,
    totalItems,
    totalPrice,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
  };
}