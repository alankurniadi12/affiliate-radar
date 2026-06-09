<script setup>
import { ArrowRight, Clock3, Layers3, Megaphone, Sparkles, Swords } from 'lucide-vue-next';

import { formatDate, formatRelativeTime, getProductKey } from '../utils/formatters';
import { getCompetitionInsight, getToneClasses, getViralInsight } from '../utils/product-insights';

defineProps({
  product: {
    type: Object,
    required: true
  }
});

const visualPalettes = [
  'from-teal-500 via-cyan-400 to-sky-500',
  'from-amber-400 via-orange-400 to-rose-500',
  'from-emerald-500 via-lime-400 to-yellow-300',
  'from-indigo-500 via-violet-500 to-fuchsia-500',
  'from-slate-800 via-slate-600 to-teal-500'
];

const getVisualPalette = (product) => {
  const key = `${product.category || ''}${product.productName || ''}`;
  const index = [...key].reduce((total, character) => total + character.charCodeAt(0), 0) % visualPalettes.length;

  return visualPalettes[index];
};

const getInitials = (name = '') =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();

const competitionBadgeClass = (competition = '') => {
  return getToneClasses(getCompetitionInsight(competition).tone);
};
</script>

<template>
  <RouterLink
    :to="{ name: 'product-detail', params: { id: getProductKey(product) } }"
    class="group flex min-h-[430px] flex-col overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md"
  >
    <div class="relative h-44 overflow-hidden bg-slate-100">
      <img
        v-if="product.imageUrl"
        :src="product.imageUrl"
        :alt="product.productName"
        class="h-full w-full object-cover transition duration-300 group-hover:scale-105"
      />
      <div v-else class="grid h-full place-items-center bg-gradient-to-br p-6 text-white" :class="getVisualPalette(product)">
        <div class="text-center">
          <span class="mx-auto grid h-16 w-16 place-items-center rounded-md bg-white/20 text-2xl font-semibold backdrop-blur">
            {{ getInitials(product.productName) || 'AR' }}
          </span>
          <p class="mt-3 text-sm font-semibold text-white/90">{{ product.category }}</p>
        </div>
      </div>
      <div class="absolute left-3 top-3 flex flex-wrap gap-2">
        <span
          class="inline-flex h-8 items-center gap-1.5 rounded-md border bg-white/95 px-2.5 text-xs font-semibold shadow-sm backdrop-blur"
          :class="competitionBadgeClass(product.competition)"
        >
          <Swords class="h-3.5 w-3.5 shrink-0" />
          {{ getCompetitionInsight(product.competition).label }}
        </span>
      </div>
      <div class="absolute bottom-3 right-3 rounded-md bg-slate-950 px-3 py-2 text-white shadow-sm">
        <p class="text-xs text-white/70">Potensi</p>
        <p class="text-lg font-semibold leading-none">{{ product.viralPotential }}/10</p>
      </div>
    </div>

    <div class="flex flex-1 flex-col p-4">
      <div class="mb-3 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
        <span class="inline-flex items-center gap-1.5">
          <Clock3 class="h-3.5 w-3.5 shrink-0" />
          {{ formatRelativeTime(product.createdAt || product.researchDate) }}
        </span>
        <span>{{ formatDate(product.researchDate) }}</span>
      </div>

      <h2 class="line-clamp-2 min-h-[3rem] text-lg font-semibold leading-6 text-slate-950">
        {{ product.productName }}
      </h2>

      <p class="mt-2 line-clamp-2 min-h-[3rem] text-sm leading-6 text-slate-600">
        {{ product.sellingReason }}
      </p>

      <div class="mt-4 grid grid-cols-2 gap-2">
        <div class="rounded-md border border-teal-100 bg-teal-50 px-3 py-2">
          <div class="flex items-center gap-2 text-sm font-semibold text-teal-900">
            <Sparkles class="h-4 w-4 text-teal-600" />
            <span>{{ getViralInsight(product.viralPotential).label }}</span>
          </div>
          <p class="mt-0.5 text-xs text-teal-700">Konten</p>
        </div>
        <div class="rounded-md border border-amber-100 bg-amber-50 px-3 py-2">
          <div class="flex items-center gap-2 text-sm font-semibold text-amber-900">
            <Megaphone class="h-4 w-4 text-amber-600" />
            <span>{{ product.adFeasibilityScore }}/100</span>
          </div>
          <p class="mt-0.5 text-xs text-amber-700">Iklan</p>
        </div>
      </div>

      <div class="mt-auto flex items-center justify-between gap-3 pt-5">
        <span class="inline-flex min-w-0 items-center gap-1.5 text-xs font-semibold text-slate-500">
          <Layers3 class="h-3.5 w-3.5 shrink-0" />
          <span class="truncate">{{ product.category }}</span>
        </span>
        <span class="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-teal-700">
          Lihat peluang
          <ArrowRight class="h-4 w-4 transition group-hover:translate-x-0.5" />
        </span>
      </div>
    </div>
  </RouterLink>
</template>
