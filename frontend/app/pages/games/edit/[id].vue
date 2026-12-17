<script setup lang="ts">
import type {
  CreateGameDto,
  UpdateGameDto,
} from '@projet/shared'

const route = useRoute()
const gamesApi = useGames()

const id = Number(route.params.id)

if (!Number.isInteger(id) || id < 1) {
  throw createError({
    statusCode: 400,
    statusMessage: 'Identifiant invalide',
  })
}

const loading = ref<boolean>(false)
const errorMessage = ref<string | null>(null)

const { data: game, error } = await useAsyncData(
  `game-${id}`,
  () => gamesApi.findOne(id),
)

async function updateGame(input: CreateGameDto): Promise<void> {
  loading.value = true
  errorMessage.value = null

  try {
    const payload: UpdateGameDto = { ...input }

    await gamesApi.update(id, payload)

    await refreshNuxtData('games')
    await navigateTo('/')
  }
  catch {
    errorMessage.value = 'Impossible de modifier le jeu.'
  }
  finally {
    loading.value = false
  }
}
</script>

<template>
  <main class="min-h-screen bg-slate-950 px-6 py-12 text-white">
    <div class="mx-auto max-w-3xl">
      <h1 class="mb-8 text-3xl font-bold">
        Modifier un jeu
      </h1>

      <p v-if="error" class="text-red-400">
        Impossible de récupérer ce jeu.
      </p>

      <p v-if="errorMessage" class="mb-4 text-red-400">
        {{ errorMessage }}
      </p>

      <GameForm
        v-if="game"
        :key="game.id"
        :game="game"
        :loading="loading"
        @submit="updateGame"
      />
    </div>
  </main>
</template>