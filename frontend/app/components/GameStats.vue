<script setup lang="ts">
import { GameStatus } from '@projet/shared'
import type { GameListPresenter } from '@projet/shared'

const props = defineProps<{
  games: GameListPresenter[]
}>()

interface Statistic {
  label: string
  value: number
  color: string
}

const statistics = computed<Statistic[]>(() => [
  {
    label: 'Total des jeux',
    value: props.games.length,
    color: 'text-white',
  },
  {
    label: 'En cours',
    value: props.games.filter(
      game => game.status === GameStatus.PLAYING,
    ).length,
    color: 'text-blue-400',
  },
  {
    label: 'Terminés',
    value: props.games.filter(
      game => game.status === GameStatus.FINISHED
        || game.status === GameStatus.COMPLETED,
    ).length,
    color: 'text-violet-400',
  },
  {
    label: 'Complétés à 100 %',
    value: props.games.filter(
      game => game.status === GameStatus.COMPLETED,
    ).length,
    color: 'text-emerald-400',
  },
])
</script>

<template>
  <div class="grid grid-cols-2 gap-4 lg:grid-cols-4">
    <article
      v-for="stat in statistics"
      :key="stat.label"
      class="rounded-2xl border border-slate-800 bg-slate-900 p-5"
    >
      <p class="text-sm text-slate-400">
        {{ stat.label }}
      </p>

      <p class="mt-2 text-3xl font-bold" :class="stat.color">
        {{ stat.value }}
      </p>
    </article>
  </div>
</template>