import type {
  GameDto,
  GameSummaryDto,
  CreateGameDto,
  UpdateGameDto,
} from '@projet/shared'

export function useGames() {
  const config = useRuntimeConfig()
  const baseURL = config.public.apiBase

  const findAll = (): Promise<GameSummaryDto[]> => {
    return $fetch<GameSummaryDto[]>('/games', {
      baseURL,
    })
  }

  const findOne = (id: number): Promise<GameDto> => {
    return $fetch<GameDto>(`/games/${id}`, {
      baseURL,
    })
  }

  const create = (input: CreateGameDto): Promise<GameDto> => {
    return $fetch<GameDto>('/games', {
      baseURL,
      method: 'POST',
      body: input,
    })
  }

  const update = (
    id: number,
    input: UpdateGameDto,
  ): Promise<GameDto> => {
    return $fetch<GameDto>(`/games/${id}`, {
      baseURL,
      method: 'PATCH',
      body: input,
    })
  }

  const remove = (id: number): Promise<void> => {
    return $fetch<void>(`/games/${id}`, {
      baseURL,
      method: 'DELETE',
    })
  }

  return {
    findAll,
    findOne,
    create,
    update,
    remove,
  }
}