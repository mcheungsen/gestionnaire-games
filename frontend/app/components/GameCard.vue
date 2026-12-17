<script setup lang="ts">
import type { GameListPresenter } from '@projet/shared'

defineProps<{
  game: GameListPresenter
}>()
</script>

<template>
  <article
    class="rounded-2xl border border-slate-800 bg-slate-900 p-6
           transition hover:border-violet-500"
  >
    <div class="flex items-start justify-between gap-4">
      <div>
        <h2 class="text-xl font-semibold text-white">
          {{ game.title }}
        </h2>

        <p class="mt-1 text-sm text-slate-400">
          {{ game.platformLabel }}
        </p>
      </div>

      <span class="text-sm font-medium text-amber-400">
        ★ {{ game.ratingLabel }}
      </span>
    </div>

    <div class="mt-6">
      <span
        class="rounded-full bg-violet-500/15 px-3 py-1
               text-xs font-medium text-violet-300"
      >
        {{ game.statusLabel }}
      </span>
    </div>

    <div class="mt-6">
      <div class="mb-2 flex justify-between text-sm text-slate-400">
        <span>Progression</span>
        <span>{{ game.progressionLabel }}</span>
      </div>

      <div class="h-2 overflow-hidden rounded-full bg-slate-800">
        <div
          class="h-full rounded-full bg-violet-500 transition-all"
          :style="{ width: `${game.progression}%` }"
        />
      </div>
    </div>
  </article>
</template>