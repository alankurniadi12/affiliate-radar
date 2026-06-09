<script setup>
import { BadgeCheck, Clock3, Megaphone, Rocket, Search, SlidersHorizontal, X } from 'lucide-vue-next';
import { computed, reactive, watch } from 'vue';

import { PRODUCT_CATEGORIES } from '../constants/product-categories';
import { SORT_LABELS } from '../utils/product-insights';

const props = defineProps({
  modelValue: {
    type: Object,
    required: true
  },
  categoryCounts: {
    type: Object,
    default: () => ({})
  }
});

const emit = defineEmits(['update:modelValue', 'reset']);

let filters = reactive({ ...props.modelValue });

watch(
  () => props.modelValue,
  (value) => {
    Object.assign(filters, value);
  },
  { deep: true }
);

const resetFilters = () => {
  emit('reset');
};

const quickFilters = [
  {
    label: 'Cocok untuk pemula',
    description: 'Persaingan rendah',
    icon: BadgeCheck,
    iconClass: 'bg-emerald-100 text-emerald-700',
    filters: { competition: 'rendah' }
  },
  {
    label: 'Potensi laku tinggi',
    description: 'Produk paling menarik',
    icon: Rocket,
    iconClass: 'bg-teal-100 text-teal-700',
    filters: { sort: 'viral' }
  },
  {
    label: 'Cocok iklan',
    description: 'Mudah dipromosikan',
    icon: Megaphone,
    iconClass: 'bg-sky-100 text-sky-700',
    filters: { sort: 'adsScore' }
  },
  {
    label: 'Produk terbaru',
    description: 'Data paling baru',
    icon: Clock3,
    iconClass: 'bg-amber-100 text-amber-700',
    filters: { sort: 'latest' }
  }
];

const applyQuickFilter = (quickFilter) => {
  Object.assign(filters, quickFilter.filters);
};

const isQuickFilterActive = (quickFilter) =>
  Object.entries(quickFilter.filters).every(([key, value]) => filters[key] === value);

const categoryOptions = computed(() =>
  PRODUCT_CATEGORIES.map((category) => ({
    label: category,
    value: category,
    total: props.categoryCounts[category.toLowerCase()] || 0
  }))
);

watch(
  filters,
  (value) => {
    emit('update:modelValue', { ...value });
  },
  { deep: true }
);
</script>

<template>
  <section class="rounded-md border border-slate-200 bg-white p-4 shadow-sm">
    <div class="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div class="flex items-center gap-2 text-sm font-semibold text-slate-800">
        <span class="grid h-9 w-9 place-items-center rounded-md bg-slate-950 text-white">
          <SlidersHorizontal class="h-4 w-4" />
        </span>
        <span>
          <span class="block text-base text-slate-950">Cari peluang yang cocok</span>
          <span class="block text-xs font-medium text-slate-500">Pilih berdasarkan gaya jualan, kategori, dan prioritas.</span>
        </span>
      </div>
      <button
        type="button"
        class="inline-flex h-9 items-center justify-center gap-2 rounded-md border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
        @click="resetFilters"
      >
        <X class="h-4 w-4" />
        Hapus pilihan
      </button>
    </div>

    <div class="mb-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
      <button
        v-for="quickFilter in quickFilters"
        :key="quickFilter.label"
        type="button"
        class="min-h-[76px] rounded-md border px-3 py-2 text-left transition"
        :class="
          isQuickFilterActive(quickFilter)
            ? 'border-teal-300 bg-teal-50 text-teal-800'
            : 'border-slate-200 bg-white text-slate-700 hover:border-teal-200 hover:bg-teal-50'
        "
        @click="applyQuickFilter(quickFilter)"
      >
        <span class="flex items-center gap-3">
          <span class="grid h-10 w-10 shrink-0 place-items-center rounded-md" :class="quickFilter.iconClass">
            <component :is="quickFilter.icon" class="h-5 w-5" />
          </span>
          <span class="min-w-0">
            <span class="block text-sm font-semibold">{{ quickFilter.label }}</span>
            <span class="mt-0.5 block text-xs text-slate-500">{{ quickFilter.description }}</span>
          </span>
        </span>
      </button>
    </div>

    <div class="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
      <label class="relative md:col-span-2">
        <Search class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          v-model="filters.search"
          type="search"
          class="h-11 w-full rounded-md border border-slate-200 bg-white pl-10 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-400 focus:ring-2 focus:ring-teal-100"
          placeholder="Cari nama produk atau kategori"
        />
      </label>

      <select
        v-model="filters.category"
        class="h-11 rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-teal-400 focus:ring-2 focus:ring-teal-100"
      >
        <option value="">Semua kategori</option>
        <option v-for="category in categoryOptions" :key="category.value" :value="category.value">
          {{ category.label }} ({{ category.total }})
        </option>
      </select>

      <select
        v-model="filters.competition"
        class="h-11 rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-teal-400 focus:ring-2 focus:ring-teal-100"
      >
        <option value="">Semua persaingan</option>
        <option value="rendah">Rendah - cocok pemula</option>
        <option value="sedang">Sedang - masih bisa dicoba</option>
        <option value="tinggi">Tinggi - perlu strategi kuat</option>
      </select>

      <select
        v-model="filters.sort"
        class="h-11 rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-teal-400 focus:ring-2 focus:ring-teal-100 md:col-span-2 xl:col-span-1"
      >
        <option value="latest">{{ SORT_LABELS.latest }}</option>
        <option value="viral">{{ SORT_LABELS.viral }}</option>
        <option value="adsScore">{{ SORT_LABELS.adsScore }}</option>
      </select>
    </div>
  </section>
</template>
