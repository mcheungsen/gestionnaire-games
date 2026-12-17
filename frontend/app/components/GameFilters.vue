<script setup lang="ts">
import { GameStatus, GAME_STATUS_LABELS } from '@projet/shared'
import type { PlatformDto } from '@projet/shared'

defineProps<{
  platforms: PlatformDto[]
}>()

const search = defineModel<string>('search', {
  required: true,
})

const status = defineModel<GameStatus | ''>('status', {
  required: true,
})

const platformId = defineModel<number | null>('platformId', {
  required: true,
})

const statuses: GameStatus[] = Object.values(GameStatus)

function resetFilters(): void {
  search.value = ''
  status.value = ''
  platformId.value = null
}
</script>

<template>
  <div class="flex flex-col gap-4 md:flex-row">
    <input
      v-model="search"
      type="search"
      placeholder="Rechercher un jeu..."
      class="flex-1 rounded-xl border border-slate-700
             bg-slate-900 px-4 py-3 text-white
             outline-none focus:border-violet-500"
    >

    <select
      v-model="status"
      class="rounded-xl border border-slate-700
             bg-slate-900 px-4 py-3 text-white"
    >
      <option value="">
        Tous les statuts
      </option>

      <option
        v-for="item in statuses"
        :key="item"
        :value="item"
      >
        {{ GAME_STATUS_LABELS[item] }}
      </option>
    </select>

    <select
      v-model="platformId"
      class="rounded-xl border border-slate-700
             bg-slate-900 px-4 py-3 text-white"
    >
      <option :value="null">
        Toutes les plateformes
      </option>

      <option
        v-for="platform in platforms"
        :key="platform.id"
        :value="platform.id"
      >
        {{ platform.name }}
      </option>
    </select>

    <button
      class="rounded-xl border border-slate-700 px-4 py-3
             text-slate-300 transition hover:bg-slate-800"
      @click="resetFilters"
    >
      Réinitialiser
    </button>
  </div>
</template>