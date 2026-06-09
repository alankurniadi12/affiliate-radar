<script setup>
import { Check, ChevronDown, ChevronUp, Copy } from 'lucide-vue-next';
import { computed, ref } from 'vue';

const props = defineProps({
  title: {
    type: String,
    required: true
  },
  helper: {
    type: String,
    default: ''
  },
  copyLabel: {
    type: String,
    default: 'Salin'
  },
  value: {
    type: String,
    default: ''
  }
});

const copied = ref(false);
const isExpanded = ref(false);
const compactCharacterLimit = 220;
const compactLineLimit = 4;

const shouldTruncate = computed(() => {
  if (!props.value) {
    return false;
  }

  return props.value.length > compactCharacterLimit || props.value.split('\n').length > compactLineLimit;
});

const copyPrompt = async () => {
  if (!props.value) {
    return;
  }

  await navigator.clipboard.writeText(props.value);
  copied.value = true;
  window.setTimeout(() => {
    copied.value = false;
  }, 1500);
};
</script>

<template>
  <section class="rounded-md border border-slate-200 bg-white p-4 shadow-sm">
    <div class="mb-3 flex items-start justify-between gap-3">
      <div>
        <h3 class="text-sm font-semibold text-slate-900">{{ title }}</h3>
        <p v-if="helper" class="mt-1 text-xs leading-5 text-slate-500">{{ helper }}</p>
      </div>
      <button
        type="button"
        class="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-600 transition hover:border-teal-300 hover:bg-teal-50 hover:text-teal-700 disabled:opacity-40"
        :disabled="!value"
        :title="copied ? 'Tersalin' : copyLabel"
        @click="copyPrompt"
      >
        <Check v-if="copied" class="h-4 w-4" />
        <Copy v-else class="h-4 w-4" />
        <span>{{ copied ? 'Tersalin' : copyLabel }}</span>
      </button>
    </div>
    <div class="relative">
      <p
        class="whitespace-pre-wrap text-sm leading-6 text-slate-600 transition-[max-height]"
        :class="shouldTruncate && !isExpanded ? 'max-h-24 overflow-hidden' : ''"
      >
        {{ value || '-' }}
      </p>
      <div
        v-if="shouldTruncate && !isExpanded"
        class="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-b from-transparent to-white"
      />
    </div>
    <button
      v-if="shouldTruncate"
      type="button"
      class="mt-3 inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-600 transition hover:border-teal-300 hover:bg-teal-50 hover:text-teal-700"
      :aria-expanded="isExpanded"
      @click="isExpanded = !isExpanded"
    >
      <ChevronUp v-if="isExpanded" class="h-3.5 w-3.5" />
      <ChevronDown v-else class="h-3.5 w-3.5" />
      {{ isExpanded ? 'Tutup' : 'Lihat lengkap' }}
    </button>
  </section>
</template>
