<script setup>
import { ArrowLeft, Image, Layers3, Loader2, Megaphone, MessageSquareText, Sparkles, Swords, Video } from 'lucide-vue-next';
import { computed, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';

import AppShell from '../components/AppShell.vue';
import PromptBox from '../components/PromptBox.vue';
import { getProduct } from '../services/product.service';
import { formatDate } from '../utils/formatters';
import { getAdsInsight, getCompetitionInsight, getToneClasses, getViralInsight } from '../utils/product-insights';

const route = useRoute();

const product = ref(null);
const isLoading = ref(false);
const errorMessage = ref('');

const competitionBadgeClass = (competition = '') => {
  return getToneClasses(getCompetitionInsight(competition).tone);
};

const visualPalettes = [
  'from-teal-500 via-cyan-400 to-sky-500',
  'from-amber-400 via-orange-400 to-rose-500',
  'from-emerald-500 via-lime-400 to-yellow-300',
  'from-indigo-500 via-violet-500 to-fuchsia-500',
  'from-slate-800 via-slate-600 to-teal-500'
];

const visualPalette = computed(() => {
  const key = `${product.value?.category || ''}${product.value?.productName || ''}`;
  const index = [...key].reduce((total, character) => total + character.charCodeAt(0), 0) % visualPalettes.length;

  return visualPalettes[index];
});

const productInitials = computed(() =>
  (product.value?.productName || '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()
);

const viralInsight = computed(() => getViralInsight(product.value?.viralPotential));
const adsInsight = computed(() => getAdsInsight(product.value?.adFeasibilityScore));
const competitionInsight = computed(() => getCompetitionInsight(product.value?.competition));

const imagePrompts = computed(() => {
  if (!product.value) {
    return [];
  }

  return [
    ['Image Prompt 1', product.value.imagePrompt1],
    ['Image Prompt 2', product.value.imagePrompt2],
    ['Image Prompt 3', product.value.imagePrompt3]
  ].filter(([, value]) => value);
});

const videoPrompts = computed(() => {
  if (!product.value) {
    return [];
  }

  return [
    ['Video Prompt 1', product.value.videoPrompt1],
    ['Video Prompt 2', product.value.videoPrompt2],
    ['Video Prompt 3', product.value.videoPrompt3]
  ].filter(([, value]) => value);
});

const imagePromptHelpers = [
  'Cocok untuk foto produk utama, mockup marketplace, atau visual iklan statis.',
  'Pakai untuk variasi angle visual agar materi iklan tidak terlihat sama.',
  'Siapkan sebagai opsi cadangan saat ingin menguji gaya gambar yang berbeda.'
];

const videoPromptHelpers = [
  'Tempel ke AI video generator untuk membuat opening atau scene utama iklan.',
  'Pakai sebagai variasi alur video pendek untuk Reels, TikTok, atau Shorts.',
  'Gunakan saat butuh versi video lain dengan sudut cerita yang berbeda.'
];

const fetchProduct = async () => {
  isLoading.value = true;
  errorMessage.value = '';

  try {
    product.value = await getProduct(route.params.id);
  } catch (error) {
    errorMessage.value = error.response?.data?.message || 'Detail produk belum bisa dimuat. Coba ulangi sebentar lagi.';
  } finally {
    isLoading.value = false;
  }
};

onMounted(fetchProduct);
</script>

<template>
  <AppShell>
    <div class="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <RouterLink
        to="/products"
        class="mb-5 inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-teal-700"
      >
        <ArrowLeft class="h-4 w-4" />
        Kembali ke katalog
      </RouterLink>

      <div v-if="isLoading" class="grid min-h-72 place-items-center rounded-md border border-slate-200 bg-white">
        <div class="text-center">
          <Loader2 class="mx-auto h-7 w-7 animate-spin text-teal-600" />
          <p class="mt-3 text-sm text-slate-500">Sedang mengambil detail produk...</p>
        </div>
      </div>

      <p v-else-if="errorMessage && !product" class="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
        {{ errorMessage }}
      </p>

      <template v-else-if="product">
        <section class="mb-6 grid overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <div class="relative min-h-[320px] bg-slate-100">
            <img
              v-if="product.imageUrl"
              :src="product.imageUrl"
              :alt="product.productName"
              class="h-full min-h-[320px] w-full object-cover"
            />
            <div v-else class="grid h-full min-h-[320px] place-items-center bg-gradient-to-br p-8 text-white" :class="visualPalette">
              <div class="text-center">
                <span class="mx-auto grid h-24 w-24 place-items-center rounded-md bg-white/20 text-4xl font-semibold backdrop-blur">
                  {{ productInitials || 'AR' }}
                </span>
                <p class="mt-4 text-base font-semibold text-white/90">{{ product.category }}</p>
              </div>
            </div>
            <div class="absolute bottom-4 left-4 rounded-md bg-slate-950 px-4 py-3 text-white shadow-sm">
              <p class="text-xs text-white/70">Potensi laku</p>
              <p class="text-3xl font-semibold leading-none">{{ product.viralPotential }}/10</p>
            </div>
          </div>

          <div class="flex flex-col justify-center p-5 sm:p-7">
            <p class="text-sm font-medium text-slate-500">{{ formatDate(product.researchDate) }}</p>
            <h1 class="mt-2 text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl">
              {{ product.productName }}
            </h1>
            <p class="mt-4 text-base leading-7 text-slate-600">{{ product.sellingReason }}</p>

            <div class="mt-5 flex flex-wrap gap-2">
              <span class="inline-flex h-8 max-w-full items-center gap-1.5 rounded-md border border-teal-200 bg-teal-50 px-3 text-xs font-semibold text-teal-700">
                <Layers3 class="h-3.5 w-3.5 shrink-0" />
                <span class="truncate">{{ product.category }}</span>
              </span>
              <span
                class="inline-flex h-8 max-w-full items-center gap-1.5 rounded-md border px-3 text-xs font-semibold"
                :class="competitionBadgeClass(product.competition)"
              >
                <Swords class="h-3.5 w-3.5 shrink-0" />
                <span class="truncate">{{ competitionInsight.label }}</span>
              </span>
            </div>

            <div class="mt-6 grid gap-3 sm:grid-cols-3">
              <div class="rounded-md border border-teal-100 bg-teal-50 p-3">
                <Sparkles class="h-5 w-5 text-teal-600" />
                <p class="mt-2 text-sm font-semibold text-teal-950">{{ viralInsight.label }}</p>
                <p class="mt-1 text-xs leading-5 text-teal-700">{{ viralInsight.helper }}</p>
              </div>
              <div class="rounded-md border border-amber-100 bg-amber-50 p-3">
                <Megaphone class="h-5 w-5 text-amber-600" />
                <p class="mt-2 text-sm font-semibold text-amber-950">{{ adsInsight.label }}</p>
                <p class="mt-1 text-xs leading-5 text-amber-700">{{ product.adFeasibilityScore }}/100</p>
              </div>
              <div class="rounded-md border border-rose-100 bg-rose-50 p-3">
                <Swords class="h-5 w-5 text-rose-600" />
                <p class="mt-2 text-sm font-semibold text-rose-950">{{ competitionInsight.label }}</p>
                <p class="mt-1 text-xs leading-5 text-rose-700">{{ competitionInsight.helper }}</p>
              </div>
            </div>
          </div>
        </section>

        <p v-if="errorMessage" class="mb-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {{ errorMessage }}
        </p>

        <section class="mb-6 grid gap-4 lg:grid-cols-2">
          <PromptBox title="Kenapa produk ini menarik" :value="product.sellingReason" />
          <PromptBox title="Target pembeli" :value="product.targetAudience" />
        </section>

        <section class="mb-6">
          <div class="mb-3 flex items-center gap-2">
            <span class="grid h-9 w-9 place-items-center rounded-md bg-slate-950 text-white">
              <MessageSquareText class="h-4 w-4" />
            </span>
            <h2 class="text-lg font-semibold text-slate-950">Bahan konten cepat pakai</h2>
          </div>
          <div class="grid gap-4 lg:grid-cols-3">
            <PromptBox title="Pembuka 3 detik pertama" :value="product.firstThreeSecondHook" />
            <PromptBox title="Caption pendek" :value="product.shortCaption" />
            <PromptBox title="Ide teks di video" :value="product.overlayTextIdeas" />
          </div>
        </section>

        <div class="grid gap-6 xl:grid-cols-2">
          <section>
            <div class="mb-3 flex items-center gap-2">
              <span class="grid h-9 w-9 place-items-center rounded-md bg-teal-600 text-white">
                <Image class="h-4 w-4" />
              </span>
              <div>
                <h2 class="text-lg font-semibold text-slate-950">Prompt gambar siap salin</h2>
                <p class="mt-1 text-sm leading-6 text-slate-500">
                  Pilih salah satu ide, salin, lalu tempel ke AI image generator untuk membuat visual produk.
                </p>
              </div>
            </div>
            <div class="space-y-3">
              <PromptBox
                v-for="([title, value], index) in imagePrompts"
                :key="title"
                :title="title.replace('Image Prompt', 'Prompt gambar')"
                :helper="imagePromptHelpers[index]"
                copy-label="Salin prompt"
                :value="value"
              />
            </div>
          </section>

          <section>
            <div class="mb-3 flex items-center gap-2">
              <span class="grid h-9 w-9 place-items-center rounded-md bg-amber-500 text-white">
                <Video class="h-4 w-4" />
              </span>
              <div>
                <h2 class="text-lg font-semibold text-slate-950">Prompt video promosi</h2>
                <p class="mt-1 text-sm leading-6 text-slate-500">
                  Salin prompt ini ke AI video generator untuk membuat konsep video iklan yang siap diuji.
                </p>
              </div>
            </div>
            <div class="space-y-3">
              <PromptBox
                v-for="([title, value], index) in videoPrompts"
                :key="title"
                :title="title.replace('Video Prompt', 'Prompt video')"
                :helper="videoPromptHelpers[index]"
                copy-label="Salin prompt"
                :value="value"
              />
            </div>
          </section>
        </div>
      </template>
    </div>
  </AppShell>
</template>
