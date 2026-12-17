<script setup lang="ts">
import { GameListPresenter } from '@projet/shared'

import type {
    GameStatus,
    GameSummaryDto,
    PlatformDto,
} from '@projet/shared'

const gamesApi = useGames()
const platformsApi = usePlatforms()

const search = ref<string>('')
const selectedStatus = ref<GameStatus | ''>('')
const selectedPlatform = ref<number | null>(null)

const {
    data: games,
    status,
    error,
} = await useAsyncData<GameSummaryDto[]>(
    'games',
    () => gamesApi.findAll(),
    { default: () => [] },
)

const {
    data: platforms,
    error: platformsError,
} = await useAsyncData<PlatformDto[]>(
    'platforms',
    () => platformsApi.findAll(),
    { default: () => [] },
)

const presentedGames = computed<GameListPresenter[]>(() =>
    games.value.map(game => new GameListPresenter(game)),
)

const filteredGames = computed<GameListPresenter[]>(() => {
    const query = search.value.trim().toLowerCase()

    return games.value
        .filter((game) => {
            const matchesSearch = game.title
                .toLowerCase()
                .includes(query)

            const matchesStatus =
                selectedStatus.value === ''
                || game.status === selectedStatus.value

            const matchesPlatform =
                selectedPlatform.value === null
                || game.platform.id === selectedPlatform.value

            return matchesSearch && matchesStatus && matchesPlatform
        })
        .map(game => new GameListPresenter(game))
})
</script>

<template>
    <main class="min-h-screen bg-slate-950 text-white">
        <div class="mx-auto max-w-7xl px-6 py-12">

            <header class="mb-10">
                <h1 class="text-4xl font-bold tracking-tight">
                    Game<span class="text-violet-400">Tracker</span>
                </h1>

                <p class="mt-2 text-slate-400">
                    Retrouve tes jeux et suis ta progression.
                </p>

                <NuxtLink to="/games/create" class="inline-flex rounded-xl bg-violet-600 px-5 py-3
         font-medium text-white transition hover:bg-violet-500">
                    + Ajouter un jeu
                </NuxtLink>
            </header>

            <p v-if="status === 'pending'" class="text-slate-400">
                Chargement de la bibliothèque...
            </p>

            <p v-else-if="error" class="text-red-400">
                Impossible de récupérer les jeux.
            </p>

            <template v-else>
                <GameStats :games="presentedGames" />

                <section class="mt-10">
                    <h2 class="mb-5 text-2xl font-semibold">
                        Ma bibliothèque
                    </h2>

                    <GameFilters v-model:search="search" v-model:status="selectedStatus"
                        v-model:platform-id="selectedPlatform" :platforms="platforms" />

                    <p v-if="platformsError" class="mt-3 text-amber-400">
                        Les plateformes sont indisponibles.
                    </p>

                    <p class="my-5 text-sm text-slate-400">
                        {{ filteredGames.length }} jeu(x) sur {{ games.length }}
                    </p>

                    <div v-if="filteredGames.length" class="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                        <GameCard v-for="game in filteredGames" :key="game.id" :game="game" />
                    </div>

                    <div v-else class="rounded-2xl border border-dashed
                   border-slate-700 p-12 text-center text-slate-400">
                        Aucun jeu trouvé.
                    </div>
                </section>
            </template>

        </div>
    </main>
</template>