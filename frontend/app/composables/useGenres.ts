import type { GenreDto } from '@projet/shared'

export function useGenres() {
  const config = useRuntimeConfig()
  const baseURL = config.public.apiBase

  const findAll = (): Promise<GenreDto[]> => {
    return $fetch<GenreDto[]>('/genres', {
      baseURL,
    })
  }

  return {
    findAll,
  }
}