import { createRouter, createWebHistory } from 'vue-router';

import { useAuthStore } from '../stores/auth.store';
import DashboardView from '../views/DashboardView.vue';
import LoginView from '../views/LoginView.vue';
import ProductDetailView from '../views/ProductDetailView.vue';
import TutorialView from '../views/TutorialView.vue';

const routes = [
  {
    path: '/',
    name: 'home',
    component: DashboardView,
    meta: { requiresAuth: true }
  },
  {
    path: '/login',
    name: 'login',
    component: LoginView,
    meta: { guestOnly: true }
  },
  {
    path: '/products',
    name: 'products',
    component: DashboardView,
    meta: { requiresAuth: true }
  },
  {
    path: '/tutorial',
    name: 'tutorial',
    component: TutorialView,
    meta: { requiresAuth: true }
  },
  {
    path: '/dashboard',
    redirect: '/products'
  },
  {
    path: '/products/:id',
    name: 'product-detail',
    component: ProductDetailView,
    meta: { requiresAuth: true }
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

router.beforeEach(async (to) => {
  const authStore = useAuthStore();
  await authStore.bootstrap();

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return { name: 'login', query: { redirect: to.fullPath } };
  }

  if (to.meta.guestOnly && authStore.isAuthenticated) {
    return { name: 'home' };
  }

  return true;
});

export default router;
