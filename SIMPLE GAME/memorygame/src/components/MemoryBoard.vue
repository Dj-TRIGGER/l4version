<script setup lang="ts">
import { onMounted } from 'vue'
import GameCard from './GameCard.vue'
import { useGameLogic } from '../composables/useGameLogic'

const { 
  difficulty, 
  theme, 
  highScoreData, 
  isSoundEnabled, 
  cards, 
  moves, 
  timer, 
  isGameWon, 
  flipCard, 
  initGame 
} = useGameLogic()

onMounted(() => {
  initGame()
})
</script>

<template>
  <div class="game-wrapper">
    <header class="game-header">
      <h1>Memory Cards</h1>
<div class="stats">
        <div class="stat">
          <span class="label">Difficulty</span>
          <span class="value">{{ difficulty.toUpperCase() }}</span>
        </div>
        <div class="stat">
          <span class="label">Moves</span>
          <span class="value">{{ moves }}</span>
        </div>
        <div class="stat">
          <span class="label">Time</span>
          <span class="value">{{ timer }}</span>
        </div>
        <div v-if="highScoreData" class="stat">
          <span class="label">Best</span>
          <span class="value">{{ highScoreData.moves }}m {{ highScoreData.time }}s</span>
        </div>
      </div>
      <div class="controls">
        <select v-model="difficulty" @change="initGame" class="select-btn">
          <option value="easy">Easy (4x4)</option>
          <option value="medium">Medium (4x6)</option>
          <option value="hard">Hard (4x8)</option>
        </select>
        <select v-model="theme" @change="initGame" class="select-btn">
          <option value="animals">Animals</option>
          <option value="fruits">Fruits</option>
          <option value="food">Food</option>
          <option value="cars">Cars</option>
          <option value="houses">Houses</option>
          <option value="laptops">Laptops</option>
        </select>
        <label class="sound-toggle">
          🔊 <input type="checkbox" v-model="isSoundEnabled">
        </label>
        <button class="reset-btn" @click="initGame">🔄 New Game</button>
      </div>
    </header>

    <div class="board">
      <GameCard
        v-for="card in cards"
        :key="card.id"
        :card="card"
        @flip="flipCard"
      />
    </div>

    <div v-if="isGameWon" class="overlay">
      <div class="modal">
        <h2>🎉 Congratulations!</h2>
        <p>You won in <strong>{{ moves }}</strong> moves and <strong>{{ timer }}</strong></p>
        <button class="reset-btn" @click="initGame">Play Again</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.game-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
  padding: 1rem;
}

.game-header {
  text-align: center;
}

.game-header h1 {
  margin: 0 0 0.5rem 0;
  font-size: 2rem;
  color: var(--text-primary);
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
}

.stats {
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  margin-bottom: 0.75rem;
}

.stat {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.label {
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.6);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.value {
  font-size: 1.3rem;
  font-weight: 700;
  color: #ffffff;
}

.reset-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 0.6rem 1.5rem;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.reset-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 12px rgba(102, 126, 234, 0.3);
}

.board {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
  max-width: 600px;
  width: 100%;
  /* dynamic rows via CSS grid auto */
}

.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
  backdrop-filter: blur(4px);
}

.modal {
  background: linear-gradient(135deg, #1e1e3f 0%, #2a2a5a 100%);
  color: #ffffff;
  padding: 2rem;
  border-radius: 16px;
  text-align: center;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
  animation: popIn 0.3s ease;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.modal h2 {
  margin: 0 0 0.5rem 0;
  font-size: 1.8rem;
  color: #ffffff;
}

.modal p {
  margin: 0 0 1.5rem 0;
  color: rgba(255, 255, 255, 0.8);
}

.controls {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 1rem;
}

.select-btn {
  background: rgba(255, 255, 255, 0.1);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-size: 0.9rem;
  cursor: pointer;
}

.select-btn option {
  background: #1e1e3f;
  color: white;
}

.sound-toggle {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  color: white;
  font-size: 1rem;
}

.sound-toggle input {
  width: 1.2rem;
  height: 1.2rem;
}

@media (max-width: 600px) {
  .controls {
    flex-direction: column;
    gap: 0.5rem;
  }
}

.select-btn, .sound-toggle {
  background: rgba(255, 255, 255, 0.1);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-size: 0.9rem;
  cursor: pointer;
  margin: 0 0.5rem;
}

.select-btn option {
  background: #1e1e3f;
  color: white;
}

.sound-toggle {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
}

.controls {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 1rem;
}

@media (max-width: 600px) {
  .controls {
    flex-direction: column;
    gap: 0.5rem;
  }
}

@keyframes popIn {
  from {
    transform: scale(0.8);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

@media (max-width: 600px) {
  .board {
    gap: 0.6rem;
    max-width: 100%;
  }

  .game-header h1 {
    font-size: 1.5rem;
  }
}
</style>
