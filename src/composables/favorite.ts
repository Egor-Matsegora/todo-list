import { FAVORITE_STORAGE_KEY } from '@/constants'
import { ref } from 'vue'

export const useFavorite = () => {
  const favoriteItems = ref<number[]>([])

  const getFavoritesFromLocalStorage = (): number[] => {
    const favorites = localStorage.getItem(FAVORITE_STORAGE_KEY)
    let parsedFavorites: number[] = []

    if (!favorites) {
      return parsedFavorites
    }

    try {
      const parsedFromStorage = JSON.parse(favorites)

      return Array.isArray(parsedFromStorage)
        ? parsedFromStorage.map((item) => Number(item)).filter((item) => !isNaN(item))
        : []
    } catch (e) {
      console.error(e)

      return parsedFavorites
    }
  }

  const setFavorites = (favorites: number[]) => {
    localStorage.setItem(FAVORITE_STORAGE_KEY, JSON.stringify(favorites))
    favoriteItems.value = favorites
  }

  const toggleFavorite = (id: number) => {
    let favorites = getFavoritesFromLocalStorage()

    if (favorites.includes(id)) {
      favorites = favorites.filter((item) => item !== id)
    } else {
      favorites.push(id)
    }

    setFavorites(favorites)
  }

  const initFavoritesFromLocalStorage = () => setFavorites(getFavoritesFromLocalStorage())

  const isInFavorite = (id: number): boolean => favoriteItems.value.includes(id)

  return { favoriteItems, toggleFavorite, initFavoritesFromLocalStorage, isInFavorite }
}
