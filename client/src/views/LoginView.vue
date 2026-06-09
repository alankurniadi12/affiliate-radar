<script setup>
import { Loader2, LogIn, Radar, UserPlus } from 'lucide-vue-next';
import { reactive, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import { useAuthStore } from '../stores/auth.store';

const authStore = useAuthStore();
const route = useRoute();
const router = useRouter();

const activeMode = ref('login');

const loginForm = reactive({
  email: '',
  password: ''
});

const registerForm = reactive({
  name: '',
  email: '',
  password: '',
  passwordConfirmation: ''
});

const isSubmitting = ref(false);
const errorMessage = ref('');

const switchMode = (mode) => {
  activeMode.value = mode;
  errorMessage.value = '';
};

const submitLogin = async () => {
  isSubmitting.value = true;
  errorMessage.value = '';

  try {
    await authStore.login(loginForm);
    router.push(route.query.redirect || { name: 'home' });
  } catch (error) {
    errorMessage.value = error.response?.data?.message || 'Email atau password belum sesuai.';
  } finally {
    isSubmitting.value = false;
  }
};

const submitRegister = async () => {
  isSubmitting.value = true;
  errorMessage.value = '';

  if (registerForm.password !== registerForm.passwordConfirmation) {
    errorMessage.value = 'Konfirmasi password belum sama.';
    isSubmitting.value = false;
    return;
  }

  try {
    await authStore.register({
      name: registerForm.name,
      email: registerForm.email,
      password: registerForm.password
    });
    router.push(route.query.redirect || { name: 'home' });
  } catch (error) {
    errorMessage.value = error.response?.status === 409
      ? 'Email ini sudah terdaftar. Coba masuk dengan email tersebut.'
      : 'Pendaftaran belum berhasil. Coba cek datanya lagi.';
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<template>
  <main class="grid min-h-screen place-items-center bg-[#f6f7f2] px-4 py-10 text-slate-900">
    <section class="grid w-full max-w-5xl overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.9fr_1.1fr]">
      <div class="bg-slate-950 p-6 text-white sm:p-8">
        <span class="grid h-12 w-12 place-items-center rounded-md bg-teal-500 text-white">
          <Radar class="h-6 w-6" />
        </span>
        <h1 class="mt-6 text-3xl font-semibold leading-tight">Affiliate Radar</h1>
        <p class="mt-4 text-sm leading-6 text-slate-300">
          Temukan produk potensial, ide konten, caption, dan prompt gambar atau video yang siap dipakai untuk promosi affiliate.
        </p>
        <div class="mt-8 space-y-3 text-sm text-slate-300">
          <p class="rounded-md border border-white/10 bg-white/5 p-3">Produk riset harian dengan label keputusan yang mudah dibaca.</p>
          <p class="rounded-md border border-white/10 bg-white/5 p-3">Hook, caption, dan prompt promosi bisa langsung disalin.</p>
          <p class="rounded-md border border-white/10 bg-white/5 p-3">Akses dashboard tersedia setelah membuat akun.</p>
        </div>
      </div>

      <div class="p-6 sm:p-8">
        <div>
          <p class="text-sm font-medium text-teal-700">Akses member</p>
          <h2 class="mt-2 text-2xl font-semibold text-slate-950">
            {{ activeMode === 'login' ? 'Masuk ke dashboard' : 'Daftar akun baru' }}
          </h2>
          <p class="mt-2 text-sm leading-6 text-slate-500">
            {{ activeMode === 'login' ? 'Gunakan email dan password yang sudah terdaftar.' : 'Buat akun gratis untuk mulai melihat semua produk dan bahan promosi.' }}
          </p>
        </div>

        <div class="mt-6 grid grid-cols-2 gap-2 rounded-md bg-slate-100 p-1">
          <button
            type="button"
            class="inline-flex h-10 items-center justify-center gap-2 rounded-md text-sm font-semibold transition"
            :class="activeMode === 'login' ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-500 hover:text-slate-800'"
            @click="switchMode('login')"
          >
            <LogIn class="h-4 w-4" />
            Masuk
          </button>
          <button
            type="button"
            class="inline-flex h-10 items-center justify-center gap-2 rounded-md text-sm font-semibold transition"
            :class="activeMode === 'register' ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-500 hover:text-slate-800'"
            @click="switchMode('register')"
          >
            <UserPlus class="h-4 w-4" />
            Daftar
          </button>
        </div>

        <form v-if="activeMode === 'login'" class="mt-6 space-y-4" @submit.prevent="submitLogin">
          <label class="block">
            <span class="mb-2 block text-sm font-medium text-slate-700">Email</span>
            <input
              v-model="loginForm.email"
              type="email"
              autocomplete="email"
              class="h-12 w-full rounded-md border border-slate-200 bg-white px-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-400 focus:ring-2 focus:ring-teal-100"
              required
            />
          </label>

          <label class="block">
            <span class="mb-2 block text-sm font-medium text-slate-700">Password</span>
            <input
              v-model="loginForm.password"
              type="password"
              autocomplete="current-password"
              class="h-12 w-full rounded-md border border-slate-200 bg-white px-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-400 focus:ring-2 focus:ring-teal-100"
              required
            />
          </label>

          <p v-if="errorMessage" class="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {{ errorMessage }}
          </p>

          <button
            type="submit"
            class="inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-teal-600 px-4 text-sm font-semibold text-white transition hover:bg-teal-500 disabled:opacity-70"
            :disabled="isSubmitting"
          >
            <Loader2 v-if="isSubmitting" class="h-4 w-4 animate-spin" />
            <LogIn v-else class="h-4 w-4" />
            Masuk
          </button>
        </form>

        <form v-else class="mt-6 space-y-4" @submit.prevent="submitRegister">
          <label class="block">
            <span class="mb-2 block text-sm font-medium text-slate-700">Nama lengkap</span>
            <input
              v-model="registerForm.name"
              type="text"
              autocomplete="name"
              class="h-12 w-full rounded-md border border-slate-200 bg-white px-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-400 focus:ring-2 focus:ring-teal-100"
              required
            />
          </label>

          <label class="block">
            <span class="mb-2 block text-sm font-medium text-slate-700">Email</span>
            <input
              v-model="registerForm.email"
              type="email"
              autocomplete="email"
              class="h-12 w-full rounded-md border border-slate-200 bg-white px-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-400 focus:ring-2 focus:ring-teal-100"
              required
            />
          </label>

          <label class="block">
            <span class="mb-2 block text-sm font-medium text-slate-700">Password</span>
            <input
              v-model="registerForm.password"
              type="password"
              autocomplete="new-password"
              class="h-12 w-full rounded-md border border-slate-200 bg-white px-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-400 focus:ring-2 focus:ring-teal-100"
              minlength="8"
              required
            />
          </label>

          <label class="block">
            <span class="mb-2 block text-sm font-medium text-slate-700">Konfirmasi password</span>
            <input
              v-model="registerForm.passwordConfirmation"
              type="password"
              autocomplete="new-password"
              class="h-12 w-full rounded-md border border-slate-200 bg-white px-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-400 focus:ring-2 focus:ring-teal-100"
              minlength="8"
              required
            />
          </label>

          <p v-if="errorMessage" class="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {{ errorMessage }}
          </p>

          <button
            type="submit"
            class="inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-teal-600 px-4 text-sm font-semibold text-white transition hover:bg-teal-500 disabled:opacity-70"
            :disabled="isSubmitting"
          >
            <Loader2 v-if="isSubmitting" class="h-4 w-4 animate-spin" />
            <UserPlus v-else class="h-4 w-4" />
            Daftar dan masuk
          </button>
        </form>
      </div>
    </section>
  </main>
</template>
