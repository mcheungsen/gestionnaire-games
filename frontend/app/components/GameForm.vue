<script setup lang="ts">
import { GameStatus, GAME_STATUS_LABELS } from '@projet/shared'

import type {
    CreateGameDto,
    GameDto,
} from '@projet/shared'

const props = defineProps<{
    game?: GameDto
    loading?: boolean
}>()

const emit = defineEmits<{
    submit: [input: CreateGameDto]
}>()

const genresApi = useGenres()
const platformsApi = usePlatforms()

const { data: genres, error: genresError } = await useAsyncData(
    'genres',
    () => genresApi.findAll(),
    { default: () => [] },
)

const { data: platforms, error: platformsError } = await useAsyncData(
    'platforms',
    () => platformsApi.findAll(),
    { default: () => [] },
)

const statuses: GameStatus[] = Object.values(GameStatus)

const isEditing = computed(() => props.game !== undefined)

const form = reactive<CreateGameDto>({
    title: props.game?.title ?? '',
    description: props.game?.description ?? null,
    status: props.game?.status ?? GameStatus.BACKLOG,
    progression: props.game?.progression ?? 0,
    rating: props.game?.rating ?? null,
    playtime: props.game?.playtime ?? 0,
    platformId: props.game?.platform.id ?? 0,
    genreIds: props.game?.genres.map(genre => genre.id) ?? [],
})

function submitForm(): void {
    if (
        !form.title.trim()
        || form.platformId === 0
        || form.progression === null
        || form.playtime === null
    ) {
        return
    }

    emit('submit', {
        ...form,
        title: form.title.trim(),
        description: form.description?.trim() || null,
        rating: typeof form.rating === 'number' ? form.rating : null,
        genreIds: [...form.genreIds],
    })
}
</script>
<template>
    <form class="space-y-6 rounded-2xl border border-slate-800 bg-slate-900 p-8" @submit.prevent="submitForm">
        <!-- Titre -->
        <div>
            <label for="title" class="mb-2 block text-sm font-medium">
                Titre du jeu
            </label>

            <input id="title" v-model="form.title" type="text" required maxlength="255" placeholder="Ex. Anno 1800"
                class="form-field">
        </div>

        <!-- Description -->
        <div>
            <label for="description" class="mb-2 block text-sm font-medium">
                Description
            </label>

            <textarea id="description" v-model="form.description" rows="4" placeholder="Description du jeu..."
                class="form-field" />
        </div>

        <!-- Statut et plateforme -->
        <div class="grid gap-6 md:grid-cols-2">
            <div>
                <label for="status" class="mb-2 block text-sm font-medium">
                    Statut
                </label>

                <select id="status" v-model="form.status" class="form-field">
                    <option v-for="status in statuses" :key="status" :value="status">
                        {{ GAME_STATUS_LABELS[status] }}
                    </option>
                </select>
            </div>

            <div>
                <label for="platform" class="mb-2 block text-sm font-medium">
                    Plateforme
                </label>

                <select id="platform" v-model="form.platformId" class="form-field" required>
                    <option disabled :value="0">
                        Sélectionner une plateforme
                    </option>

                    <option v-for="platform in platforms" :key="platform.id" :value="platform.id">
                        {{ platform.name }}
                    </option>
                </select>
            </div>
        </div>

        <!-- Genres -->
        <fieldset>
            <legend class="mb-3 text-sm font-medium">
                Genres
            </legend>

            <div class="flex flex-wrap gap-3">
                <label v-for="genre in genres" :key="genre.id" class="flex cursor-pointer items-center gap-2
                 rounded-xl border border-slate-700 px-4 py-2
                 hover:border-violet-500">
                    <input v-model="form.genreIds" type="checkbox" :value="genre.id" class="accent-violet-500">

                    {{ genre.name }}
                </label>
            </div>
        </fieldset>

        <!-- Progression -->
        <div>
            <div class="mb-2 flex justify-between">
                <label for="progression" class="text-sm font-medium">
                    Progression
                </label>

                <span class="text-violet-400">
                    {{ form.progression }} %
                </span>
            </div>

            <input id="progression" v-model.number="form.progression" type="range" min="0" max="100"
                class="w-full accent-violet-500">
        </div>

        <!-- Note et temps de jeu -->
        <div class="grid gap-6 md:grid-cols-2">
            <div>
                <label for="rating" class="mb-2 block text-sm font-medium">
                    Note sur 10
                </label>

                <input id="rating" v-model.number="form.rating" type="number" min="0" max="10" step="0.5"
                    class="form-field">
            </div>

            <div>
                <label for="playtime" class="mb-2 block text-sm font-medium">
                    Temps de jeu (minutes)
                </label>

                <input id="playtime" v-model.number="form.playtime" type="number" min="0" required class="form-field">
            </div>
        </div>

        <p v-if="genresError || platformsError" class="text-sm text-red-400">
            Impossible de charger les genres ou les plateformes.
        </p>

        <!-- Actions -->
        <div class="flex justify-end gap-4 pt-4">
            <NuxtLink to="/" class="rounded-xl border border-slate-700 px-5 py-3
               hover:bg-slate-800">
                Annuler
            </NuxtLink>

            <button type="submit" :disabled="loading || !form.platformId || !form.title.trim()
                || !!genresError || !!platformsError" class="rounded-xl bg-violet-600 px-5 py-3 font-medium
               hover:bg-violet-500 disabled:cursor-not-allowed
               disabled:opacity-50">
                {{ isEditing ? 'Enregistrer' : 'Ajouter le jeu' }}
            </button>
        </div>
    </form>
</template>