<script setup>
import {
  ChevronLeft,
  ChevronRight,
  Loader2,
  PackageSearch
} from 'lucide-vue-next';
import { computed, onMounted, reactive, ref, watch } from 'vue';

import AppShell from '../components/AppShell.vue';
import ProductFilter from '../components/ProductFilter.vue';
import ProductListItem from '../components/ProductListItem.vue';
import { getProducts } from '../services/product.service';
import { SORT_LABELS } from '../utils/product-insights';

const defaultFilters = {
  search: '',
  category: '',
  competition: '',
  sort: 'latest'
};

const filters = reactive({ ...defaultFilters });
const products = ref([]);
const currentPage = ref(1);
const meta = ref({ total: 0, page: 1, limit: 12 });
const categoryCounts = ref({});
const isLoading = ref(false);
const errorMessage = ref('');
let fetchTimer;

const totalPages = computed(() => Math.max(Math.ceil(meta.value.total / meta.value.limit), 1));
const shouldShowPagination = computed(() => meta.value.total > meta.value.limit);
const pageStart = computed(() => {
  if (!meta.value.total) {
    return 0;
  }

  return (meta.value.page - 1) * meta.value.limit + 1;
});
const pageEnd = computed(() => Math.min(meta.value.page * meta.value.limit, meta.value.total));
const visiblePages = computed(() => {
  const pages = [];
  const start = Math.max(currentPage.value - 1, 1);
  const end = Math.min(start + 2, totalPages.value);

  for (let page = Math.max(end - 2, 1); page <= end; page += 1) {
    pages.push(page);
  }

  return pages;
});
const beginnerFriendlyCount = computed(
  () => products.value.filter((product) => product.competition?.toLowerCase().includes('rendah')).length
);
const highPotentialCount = computed(
  () => products.value.filter((product) => Number(product.viralPotential || 0) >= 8).length
);
const adsReadyCount = computed(
  () => products.value.filter((product) => Number(product.adFeasibilityScore || 0) >= 80).length
);
const sortLabel = computed(() => SORT_LABELS[filters.sort] || filters.sort);

const buildParams = () => {
  return Object.fromEntries(
    Object.entries({ ...filters, page: currentPage.value, limit: 12 }).filter(([, value]) => value !== '')
  );
};

const fetchProducts = async () => {
  isLoading.value = true;
  errorMessage.value = '';

  try {
    const response = await getProducts(buildParams());
    products.value = response.data;
    meta.value = response.meta;
    categoryCounts.value = Object.fromEntries(
      (response.meta.categoryCounts || []).map((item) => [item.category.toLowerCase(), item.total])
    );
  } catch (error) {
    errorMessage.value = error.response?.data?.message || 'Produk belum bisa dimuat. Coba ulangi sebentar lagi.';
  } finally {
    isLoading.value = false;
  }
};

const resetFilters = () => {
  currentPage.value = 1;
  Object.assign(filters, defaultFilters);
};

const updateFilters = (nextFilters) => {
  Object.assign(filters, nextFilters);
};

const goToPage = (page) => {
  const nextPage = Math.min(Math.max(page, 1), totalPages.value);

  if (nextPage === currentPage.value) {
    return;
  }

  currentPage.value = nextPage;
  fetchProducts();
};

watch(
  filters,
  () => {
    currentPage.value = 1;
    window.clearTimeout(fetchTimer);
    fetchTimer = window.setTimeout(fetchProducts, 300);
  },
  { deep: true }
);

onMounted(fetchProducts);
</script>

<template>
  <AppShell>
    <section class="border-b border-slate-200 bg-white">
      <div class="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(340px,0.95fr)] lg:px-8 lg:py-14">
        <div class="flex flex-col justify-center">
          <p class="text-sm font-semibold uppercase tracking-wide text-teal-700">Riset produk harian</p>
          <h1 class="mt-3 max-w-3xl text-4xl font-semibold leading-tight text-slate-950 sm:text-5xl">
            Temukan produk affiliate yang layak dicoba hari ini.
          </h1>
          <p class="mt-4 max-w-2xl text-base leading-7 text-slate-600">
            Pilih peluang berdasarkan potensi laku, tingkat persaingan, dan kesiapan angle konten tanpa perlu daftar akun.
          </p>
          <div class="mt-6 flex flex-wrap gap-3">
            <a
              href="#produk"
              class="inline-flex h-11 items-center justify-center rounded-md bg-slate-950 px-5 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Jelajahi produk
            </a>
            <a
              href="#filter"
              class="inline-flex h-11 items-center justify-center rounded-md border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-700 transition hover:border-teal-300 hover:bg-teal-50"
            >
              Saring peluang
            </a>
          </div>
        </div>

        <div class="grid content-end gap-3 sm:grid-cols-2">
          <div class="rounded-md border border-slate-200 bg-[#f6f7f2] p-5">
            <p class="text-sm text-slate-500">Produk terpantau</p>
            <p class="mt-2 text-4xl font-semibold text-slate-950">{{ meta.total }}</p>
            <p class="mt-2 text-sm leading-6 text-slate-600">Katalog peluang yang bisa dibuka publik.</p>
          </div>
          <div class="rounded-md border border-emerald-200 bg-emerald-50 p-5">
            <p class="text-sm text-emerald-700">Ramah pemula</p>
            <p class="mt-2 text-4xl font-semibold text-emerald-950">{{ beginnerFriendlyCount }}</p>
            <p class="mt-2 text-sm leading-6 text-emerald-800">Persaingan lebih ringan untuk mulai tes.</p>
          </div>
          <div class="rounded-md border border-amber-200 bg-amber-50 p-5">
            <p class="text-sm text-amber-700">Potensi tinggi</p>
            <p class="mt-2 text-4xl font-semibold text-amber-950">{{ highPotentialCount }}</p>
            <p class="mt-2 text-sm leading-6 text-amber-800">Produk dengan sinyal konten kuat.</p>
          </div>
          <div class="rounded-md border border-sky-200 bg-sky-50 p-5">
            <p class="text-sm text-sky-700">Siap iklan</p>
            <p class="mt-2 text-4xl font-semibold text-sky-950">{{ adsReadyCount }}</p>
            <p class="mt-2 text-sm leading-6 text-sky-800">Materi promosi lebih mudah diuji.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="produk" class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <ProductFilter
        id="filter"
        :model-value="filters"
        :category-counts="categoryCounts"
        class="mb-6"
        @update:model-value="updateFilters"
        @reset="resetFilters"
      />

      <div class="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p class="text-sm font-semibold uppercase tracking-wide text-teal-700">Katalog peluang</p>
          <h2 class="mt-1 text-2xl font-semibold text-slate-950">Produk yang bisa kamu eksplorasi</h2>
        </div>
        <p class="text-sm text-slate-500">{{ meta.total }} produk ditemukan, diurutkan {{ sortLabel.toLowerCase() }}</p>
      </div>

      <p v-if="errorMessage" class="mb-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
        {{ errorMessage }}
      </p>

      <div v-if="isLoading" class="grid min-h-64 place-items-center rounded-md border border-slate-200 bg-white">
        <div class="text-center">
          <Loader2 class="mx-auto h-7 w-7 animate-spin text-teal-600" />
          <p class="mt-3 text-sm text-slate-500">Sedang mengambil daftar produk...</p>
        </div>
      </div>

      <section v-else-if="products.length" class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <ProductListItem v-for="product in products" :key="product._id || product.productId" :product="product" />
      </section>

      <section v-else class="grid min-h-64 place-items-center rounded-md border border-slate-200 bg-white p-8 text-center">
        <div>
          <PackageSearch class="mx-auto h-10 w-10 text-slate-400" />
          <h2 class="mt-3 text-lg font-semibold text-slate-900">Belum ada produk</h2>
          <p class="mt-1 text-sm text-slate-500">Produk dari Hermes Agent akan muncul di sini setelah data tersedia.</p>
        </div>
      </section>

      <div
        v-if="shouldShowPagination && !isLoading"
        class="mt-6 flex flex-col gap-3 rounded-md border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600 shadow-sm sm:flex-row sm:items-center sm:justify-between"
      >
        <p class="text-slate-500">
          Menampilkan {{ pageStart }}-{{ pageEnd }} dari {{ meta.total }} produk
        </p>

        <div class="flex items-center gap-2">
          <button
            type="button"
            class="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 transition hover:border-teal-300 hover:bg-teal-50 disabled:opacity-40"
            :disabled="currentPage === 1"
            title="Halaman sebelumnya"
            @click="goToPage(currentPage - 1)"
          >
            <ChevronLeft class="h-4 w-4" />
          </button>

          <button
            v-for="page in visiblePages"
            :key="page"
            type="button"
            class="inline-flex h-9 min-w-9 items-center justify-center rounded-md border px-3 text-sm font-semibold transition"
            :class="
              page === currentPage
                ? 'border-teal-300 bg-teal-50 text-teal-800'
                : 'border-slate-200 bg-white text-slate-600 hover:border-teal-300 hover:bg-teal-50'
            "
            @click="goToPage(page)"
          >
            {{ page }}
          </button>

          <button
            type="button"
            class="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 transition hover:border-teal-300 hover:bg-teal-50 disabled:opacity-40"
            :disabled="currentPage === totalPages"
            title="Halaman berikutnya"
            @click="goToPage(currentPage + 1)"
          >
            <ChevronRight class="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  </AppShell>
</template>
