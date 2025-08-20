
import type { HistoryEntry, Roast } from '../types'

const HISTORY_KEY = 'roastify_history'
const FAVORITES_KEY = 'roastify_favorites'
const MAX_HISTORY_ITEMS = 10

export const saveToHistory = (entry: HistoryEntry): void => {
  try {
    const history = getHistory()
    const newHistory = [entry, ...history.filter(h => h.topic !== entry.topic)]
      .slice(0, MAX_HISTORY_ITEMS)
    
    localStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory))
  } catch (error) {
    console.error('Failed to save to history:', error)
  }
}

export const getHistory = (): HistoryEntry[] => {
  try {
    const history = localStorage.getItem(HISTORY_KEY)
    return history ? JSON.parse(history) : []
  } catch (error) {
    console.error('Failed to get history:', error)
    return []
  }
}

export const clearHistory = (): void => {
  try {
    localStorage.removeItem(HISTORY_KEY)
  } catch (error) {
    console.error('Failed to clear history:', error)
  }
}

export const toggleFavorite = (roast: Roast): void => {
  try {
    const favorites = getFavorites()
    const existingIndex = favorites.findIndex(f => f.id === roast.id)
    
    if (existingIndex >= 0) {
      // Remove from favorites
      favorites.splice(existingIndex, 1)
    } else {
      // Add to favorites
      favorites.push({ ...roast, isFavorite: true })
    }
    
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites))
  } catch (error) {
    console.error('Failed to toggle favorite:', error)
  }
}

export const getFavorites = (): Roast[] => {
  try {
    const favorites = localStorage.getItem(FAVORITES_KEY)
    return favorites ? JSON.parse(favorites) : []
  } catch (error) {
    console.error('Failed to get favorites:', error)
    return []
  }
}

export const isFavorite = (roastId: string): boolean => {
  const favorites = getFavorites()
  return favorites.some(f => f.id === roastId)
}
