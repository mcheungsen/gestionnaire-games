import type {
    GamePresenter,
    GameListPresenter,
    CreateGameDto,
    UpdateGameDto,
} from '@projet/shared'

export function useGames() {
    const config = useRuntimeConfig()
    const baseURL = config.public.apiBase

    const findAll = (): Promise<GameListPresenter[]> => {
        return $fetch<GameListPresenter[]>('/games', {
            baseURL,
        })
    }

    const findOne = (id: number): Promise<GamePresenter> => {
        return $fetch<GamePresenter>(`/games/${id}`, {
            baseURL,
        })
    }

    const create = (input: CreateGameDto): Promise<GamePresenter> => {
        return $fetch<GamePresenter>('/games', {
            baseURL,
            method: 'POST',
            body: input,
        })
    }

    const update = (
        id: number,
        input: UpdateGameDto,
    ): Promise<GamePresenter> => {
        return $fetch<GamePresenter>(`/games/${id}`, {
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