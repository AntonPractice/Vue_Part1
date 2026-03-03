<template>
  <MainLayout @navigate="navigate">
    <component
      :is="currentPageComponent"
      :product-id="selectedProductId"
      @navigate="navigate"
      @view-product="viewProduct"
    />
  </MainLayout>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import MainLayout from '@/layouts/MainLayout.vue';

// Импортируем все страницы (уже без MainLayout внутри)
import ProductListPage from '@/pages/ProductListPage.vue';
import ProductDetailPage from '@/pages/ProductDetailPage.vue';
import CartPage from '@/pages/CartPage.vue';
import ProfilePage from '@/pages/ProfilePage.vue';
import LoginPage from '@/pages/LoginPage.vue';
import RegisterPage from '@/pages/RegisterPage.vue';
import AdminProductsPage from '@/pages/AdminProductsPage.vue';
import AdminUsersPage from '@/pages/AdminUsersPage.vue';
import OrdersPage from '@/pages/OrdersPage.vue';
import OrderDetailPage from '@/pages/OrderDetailPage.vue';

type Page =
  | 'products'
  | 'product-detail'
  | 'cart'
  | 'profile'
  | 'login'
  | 'register'
  | 'admin-products'
  | 'admin-users'
  | 'orders'
  | 'order-detail';

const currentPage = ref<Page>('products');
const selectedProductId = ref<number | null>(null);

const currentPageComponent = computed(() => {
  switch (currentPage.value) {
    case 'products': return ProductListPage;
    case 'product-detail': return ProductDetailPage;
    case 'cart': return CartPage;
    case 'profile': return ProfilePage;
    case 'login': return LoginPage;
    case 'register': return RegisterPage;
    case 'admin-products': return AdminProductsPage;
    case 'admin-users': return AdminUsersPage;
    case 'orders': return OrdersPage;
    case 'order-detail': return OrderDetailPage;
    default: return ProductListPage;
  }
});

function navigate(page: Page, productId?: number) {
  currentPage.value = page;
  if (productId !== undefined) {
    selectedProductId.value = productId;
  }
}

function viewProduct(productId: number) {
  navigate('product-detail', productId);
}
</script>