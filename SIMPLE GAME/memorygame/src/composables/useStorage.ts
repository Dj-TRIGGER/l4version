import { ref } from 'vue'

interface HighScore {
  moves: number
  time: number
  date: string
}

export function useStorage(key: string) {
  const data = ref<HighScore | null>(null)

  const load = () => {
    try {
      const stored = localStorage.getItem(key)
      if (stored) {
        data.value = JSON.parse(stored)
      }
    } catch {
      console.warn('Failed to load storage')
    }
  }

  const save = (score: HighScore) => {
    try {
      data.value = score
      localStorage.setItem(key, JSON.stringify(score))
    } catch {
      console.warn('Failed to save storage')
    }
  }

  load()

  return {
    score: data,
    save,
    load,
    clear: () => localStorage.removeItem(key)
  }
}
