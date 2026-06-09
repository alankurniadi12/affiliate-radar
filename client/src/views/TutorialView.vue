<script setup>
import { ArrowRight, ClipboardCheck, Image, ListChecks, MousePointerClick, Play, Video } from 'lucide-vue-next';

import AppShell from '../components/AppShell.vue';

const steps = [
  {
    title: 'Pilih produk yang ingin dicoba',
    description: 'Buka dashboard, lihat produk yang potensial, lalu masuk ke detail produk yang paling menarik.',
    icon: MousePointerClick
  },
  {
    title: 'Siapkan gambar produk asli',
    description: 'Ambil gambar produk dari sumber yang kamu punya. Gambar ini akan menjadi bahan utama untuk AI image generator.',
    icon: Image
  },
  {
    title: 'Salin prompt gambar',
    description: 'Di detail produk, buka bagian Prompt gambar siap salin. Salin salah satu prompt yang paling cocok.',
    icon: ClipboardCheck
  },
  {
    title: 'Buat gambar baru di AI image generator',
    description: 'Masukkan gambar produk asli dan prompt gambar ke AI image generator. Hasilnya bisa dipakai sebagai visual iklan.',
    icon: Play
  },
  {
    title: 'Salin prompt video',
    description: 'Setelah gambar iklan jadi, kembali ke detail produk dan salin prompt video promosi.',
    icon: Video
  },
  {
    title: 'Buat video promosi',
    description: 'Masukkan hasil gambar dari AI image generator ke AI video generator, lalu tambahkan prompt video yang sudah disalin.',
    icon: ListChecks
  }
];
</script>

<template>
  <AppShell>
    <div class="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <section class="mb-6 rounded-md border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <p class="text-sm font-semibold text-teal-700">Tutorial singkat</p>
        <h1 class="mt-2 text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl">
          Cara memakai prompt gambar dan video
        </h1>
        <p class="mt-4 max-w-3xl text-base leading-7 text-slate-600">
          Prompt di Affiliate Radar dibuat untuk disalin ke tool AI. Alurnya sederhana: gambar produk asli dipakai bersama
          prompt gambar untuk membuat visual baru, lalu visual baru itu dipakai bersama prompt video untuk membuat video promosi.
        </p>
      </section>

      <section class="mb-6 grid gap-4 lg:grid-cols-[1fr_auto_1fr] lg:items-stretch">
        <div class="rounded-md border border-teal-200 bg-teal-50 p-5">
          <div class="mb-4 grid h-10 w-10 place-items-center rounded-md bg-teal-600 text-white">
            <Image class="h-5 w-5" />
          </div>
          <h2 class="text-lg font-semibold text-teal-950">Tahap 1: Buat gambar iklan</h2>
          <p class="mt-2 text-sm leading-6 text-teal-800">
            Masukkan gambar produk asli dan prompt gambar ke AI image generator. Jangan hanya memasukkan prompt saja,
            karena AI perlu melihat bentuk produk yang ingin dibuatkan visualnya.
          </p>
        </div>

        <div class="hidden place-items-center px-2 text-slate-400 lg:grid">
          <ArrowRight class="h-7 w-7" />
        </div>

        <div class="rounded-md border border-amber-200 bg-amber-50 p-5">
          <div class="mb-4 grid h-10 w-10 place-items-center rounded-md bg-amber-500 text-white">
            <Video class="h-5 w-5" />
          </div>
          <h2 class="text-lg font-semibold text-amber-950">Tahap 2: Buat video promosi</h2>
          <p class="mt-2 text-sm leading-6 text-amber-800">
            Masukkan hasil gambar dari AI image generator ke AI video generator, lalu tambahkan prompt video. Dengan begitu
            video punya gambar acuan yang jelas dan arahan gerakan yang sesuai.
          </p>
        </div>
      </section>

      <section class="mb-6">
        <div class="mb-3 flex items-center gap-2">
          <span class="grid h-9 w-9 place-items-center rounded-md bg-slate-950 text-white">
            <ListChecks class="h-4 w-4" />
          </span>
          <h2 class="text-lg font-semibold text-slate-950">Langkah lengkap</h2>
        </div>

        <div class="grid gap-3 md:grid-cols-2">
          <article
            v-for="(step, index) in steps"
            :key="step.title"
            class="rounded-md border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div class="flex items-start gap-3">
              <span class="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-slate-100 text-slate-700">
                <component :is="step.icon" class="h-5 w-5" />
              </span>
              <div>
                <p class="text-xs font-semibold text-teal-700">Langkah {{ index + 1 }}</p>
                <h3 class="mt-1 text-base font-semibold text-slate-950">{{ step.title }}</h3>
                <p class="mt-2 text-sm leading-6 text-slate-600">{{ step.description }}</p>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section class="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
        <h2 class="text-lg font-semibold text-slate-950">Ringkasnya</h2>
        <div class="mt-4 grid gap-3 text-sm leading-6 text-slate-600 md:grid-cols-3">
          <p class="rounded-md bg-slate-50 p-3">1. Gambar produk asli + prompt gambar masuk ke AI image generator.</p>
          <p class="rounded-md bg-slate-50 p-3">2. Hasil gambar baru disimpan sebagai bahan visual iklan.</p>
          <p class="rounded-md bg-slate-50 p-3">3. Hasil gambar baru + prompt video masuk ke AI video generator.</p>
        </div>
      </section>
    </div>
  </AppShell>
</template>
