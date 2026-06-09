<script setup>
import { LogIn, LogOut, Radar } from 'lucide-vue-next';
import { useRouter } from 'vue-router';

import { useAuthStore } from '../stores/auth.store';

const authStore = useAuthStore();
const router = useRouter();

const handleLogout = () => {
  authStore.logout();
  router.push({ name: 'login' });
};
</script>

<template>
  <div class="min-h-screen bg-[#f6f7f2] text-slate-950">
    <header class="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div class="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
        <RouterLink to="/" class="flex min-w-0 items-center gap-3">
          <span class="grid h-10 w-10 place-items-center rounded-md bg-slate-950 text-white shadow-sm">
            <Radar class="h-5 w-5" />
          </span>
          <span class="min-w-0">
            <span class="block text-base font-semibold leading-5">Affiliate Radar</span>
            <span class="block text-xs text-slate-500">Peluang produk harian</span>
          </span>
        </RouterLink>

        <nav class="order-3 flex w-full items-center gap-4 overflow-x-auto text-sm font-medium text-slate-600 sm:order-none sm:w-auto sm:gap-6">
          <RouterLink to="/" class="transition hover:text-slate-950">Beranda</RouterLink>
          <RouterLink to="/products" class="transition hover:text-slate-950">Produk</RouterLink>
          <RouterLink to="/tutorial" class="transition hover:text-slate-950">Tutorial</RouterLink>
        </nav>

        <div class="flex items-center gap-2">
          <span
            v-if="authStore.isAuthenticated"
            class="hidden max-w-40 truncate rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 sm:block"
            :title="authStore.user?.name"
          >
            {{ authStore.user?.name || 'User' }}
          </span>
          <button
            v-if="authStore.isAuthenticated"
            type="button"
            class="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
            title="Keluar"
            @click="handleLogout"
          >
            <LogOut class="h-4 w-4" />
          </button>
          <RouterLink
            v-else
            to="/login"
            class="inline-flex h-10 items-center gap-2 rounded-md border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
          >
            <LogIn class="h-4 w-4" />
            Masuk
          </RouterLink>
        </div>
      </div>
    </header>

    <main>
      <slot />
    </main>

    <footer class="border-t border-slate-200 bg-white">
      <div class="mx-auto grid max-w-7xl gap-4 px-4 py-7 text-sm text-slate-500 sm:px-6 md:grid-cols-[1fr_auto] md:items-center lg:px-8">
        <div>
          <p class="font-semibold text-slate-800">Affiliate Radar</p>
          <p class="mt-1 max-w-2xl">
            Katalog peluang produk, ide konten, dan bahan promosi yang bisa langsung dipindai.
          </p>
        </div>

        <div class="flex flex-wrap gap-x-4 gap-y-2 md:justify-end">
          <span>Data diperbarui harian</span>
          <span>Akses member</span>
          <span>Prompt siap salin</span>
        </div>
      </div>
    </footer>
  </div>
</template>
