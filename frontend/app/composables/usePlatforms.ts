import type { PlatformDto } from '@projet/shared'

export function usePlatforms() {
  const config = useRuntimeConfig()
  const baseURL = config.public.apiBase

  const findAll = (): Promise<PlatformDto[]> => {
    return $fetch<PlatformDto[]>('/platforms', {
      baseURL,
    })
  }

  return {
    findAll,
  }
}