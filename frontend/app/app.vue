<script setup lang="ts">
const config = useRuntimeConfig()

const { data, error, status } = await useFetch<string>('/', {
  baseURL: config.public.apiBase,
  server: false,
})
</script>

<template>
  <main class="flex min-h-screen items-center justify-center bg-slate-950">
    <div class="text-center">
      <p v-if="status === 'pending'" class="text-white">
        Chargement...
      </p>

      <p v-else-if="error" class="text-red-500">
        Impossible de contacter l'API
      </p>

      <h1 v-else class="text-5xl font-bold text-emerald-400">
        {{ data }}
      </h1>
    </div>
  </main>
</template>