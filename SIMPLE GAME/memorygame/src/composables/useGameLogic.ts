import { ref, computed, onUnmounted } from 'vue'
import { useStorage } from './useStorage'

export interface Card {
  id: number
  icon: string
  isFlipped: boolean
  isMatched: boolean
}

const EMOJI_SETS = {
  animals: ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐯', '🐸', '🐵', '🐷', '🐸', '🦁'],
  fruits: ['🍎', '🍌', '🍇', '🍉', '🍓', '🍒', '🍊', '🥝', '🥭', '🍍', '🍋', '🥥'],
  food: ['🍕', '🌮', '🍔', '🍟', '🍜', '🍣', '🌮', '🥞', '🧁', '🍩', '🍰'],
  cars: ['🚗', '🚕', '🚙', '🚌', '🚎', '🏎️', '🚑', '🚒', '🚐', '🚚', '🚛', '🚜'],
  houses: ['🏠', '🏡', '🏘️', '🏚️', '🏗️', '🏘️', '🏠', '🏘️', '🏚️'],
  laptops: ['💻', '🖥️', '🖨️', '⌨️', '🖱️', '🖱️', '💻', '🖥️']
} as const

type Difficulty = 'easy' | 'medium' | 'hard'
type Theme = keyof typeof EMOJI_SETS

export function useGameLogic() {
  const difficulty = ref<'easy' | 'medium' | 'hard'>('easy')
  const theme = ref<keyof typeof EMOJI_SETS>('animals')
  const cards = ref<Card[]>([])
  const flippedCards = ref<Card[]>([])
  const moves = ref(0)
  const timer = ref(0)
  const isGameWon = ref(false)
  const isChecking = ref(false)
  const highScore = ref<{moves: number, time: number} | null>(null)
  const isSoundEnabled = ref(true)
  let timerInterval: ReturnType<typeof setInterval> | null = null

  const { score: highScoreData, save: saveHighScore } = useStorage(`memorygame-${difficulty.value}`)

  const formattedTime = computed(() => {
    const m = Math.floor(timer.value / 60).toString().padStart(2, '0')
    const s = (timer.value % 60).toString().padStart(2, '0')
    return `${m}:${s}`
  })

  function startTimer() {
    stopTimer()
    timerInterval = setInterval(() => {
      timer.value++
    }, 1000)
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval)
      timerInterval = null
    }
  }

  function getCardPairs(): string[] {
    const numPairs = difficulty.value === 'easy' ? 8 : difficulty.value === 'medium' ? 12 : 16
    const setKey = theme.value as Theme
    const set = EMOJI_SETS[setKey]
    const shuffled = [...set].sort(() => Math.random() - 0.5).slice(0, numPairs)
    return [...shuffled, ...shuffled]
  }

  function shuffleCards() {
    const pairs = getCardPairs()
    for (let i = pairs.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[pairs[i], pairs[j]] = [pairs[j], pairs[i]]
    }
    cards.value = pairs.map((icon, index) => ({
      id: index,
      icon,
      isFlipped: false,
      isMatched: false,
    }))
  }

  function initGame() {
    stopTimer()
    flippedCards.value = []
    moves.value = 0
    timer.value = 0
    isGameWon.value = false
    isChecking.value = false
    shuffleCards()
    startTimer()
  }

  function flipCard(card: Card) {
    if (
      isChecking.value ||
      card.isMatched ||
      card.isFlipped ||
      flippedCards.value.length >= 2
    ) {
      return
    }

    card.isFlipped = true
    flippedCards.value.push(card)

    if (flippedCards.value.length === 2) {
      moves.value++
      checkForMatch()
    }
  }

  function checkForMatch() {
    isChecking.value = true
    const card1 = flippedCards.value[0]
    const card2 = flippedCards.value[1]
    if (!card1 || !card2) {
      isChecking.value = false
      return
    }

    if (card1.icon === card2.icon) {
      setTimeout(() => {
        card1.isMatched = true
        card2.isMatched = true
        flippedCards.value = []
        isChecking.value = false
        checkWinCondition()
      }, 500)
    } else {
      setTimeout(() => {
        card1.isFlipped = false
        card2.isFlipped = false
        flippedCards.value = []
        isChecking.value = false
      }, 800)
    }
  }

  function checkWinCondition() {
    if (cards.value.every((card) => card.isMatched)) {
      isGameWon.value = true
      stopTimer()
      // Check high score
      highScoreData.value && (moves.value < highScoreData.value.moves || timer.value < highScoreData.value.time) && saveHighScore({
        moves: moves.value,
        time: timer.value,
        date: new Date().toLocaleDateString()
      })
    }
  }

  onUnmounted(() => {
    stopTimer()
  })

  return {
    difficulty,
    theme,
    highScoreData,
    isSoundEnabled,
    cards,
    moves,
    timer: formattedTime,
    isGameWon,
    flipCard,
    initGame,
  }
}

