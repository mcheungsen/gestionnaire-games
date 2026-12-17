<script setup lang="ts">
import { isApiError, type CreateGameDto } from '@projet/shared'

const gamesApi = useGames()

const loading = ref<boolean>(false)
const errorMessage = ref<string | null>(null)

async function createGame(input: CreateGameDto): Promise<void> {
    loading.value = true
    errorMessage.value = null

    try {
        await gamesApi.create(input)

        await refreshNuxtData('games')
        await navigateTo('/')
    }
    catch (error: unknown) {
        if (
            typeof error === 'object'
            && error !== null
            && 'data' in error
            && isApiError(error.data)
        ) {
            const message = error.data.message

            errorMessage.value = Array.isArray(message)
                ? message.join(', ')
                : message
        }
        else {
            errorMessage.value = 'Une erreur inattendue est survenue.'
        }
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
                Ajouter un jeu
            </h1>

            <p v-if="errorMessage" class="mb-4 text-red-400">
                {{ errorMessage }}
            </p>

            <GameForm :loading="loading" @submit="createGame" />
        </div>
    </main>
</template>