<script setup lang="ts">
import type { Card } from '../composables/useGameLogic'

const props = defineProps<{
  card: Card
}>()

const emit = defineEmits<{
  (e: 'flip', card: Card): void
}>()

function handleClick() {
  emit('flip', props.card)
}
</script>

<template>
  <div
    class="card-container"
    :class="{ flipped: card.isFlipped || card.isMatched }"
    @click="handleClick"
  >
    <div class="card-inner">
      <div class="card-face card-front">❓</div>
      <div class="card-face card-back">{{ card.icon }}</div>
    </div>
  </div>
</template>

<style scoped>
.card-container {
  perspective: 600px;
  cursor: pointer;
  width: 100%;
  aspect-ratio: 1 / 1;
  user-select: none;
}

.card-inner {
  width: 100%;
  height: 100%;
  position: relative;
  transition: transform 0.5s ease;
  transform-style: preserve-3d;
}

.card-container.flipped .card-inner {
  transform: rotateY(180deg);
}

.card-face {
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.5rem;
  border-radius: 12px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.card-front {
  background: var(--card-front);
  color: var(--text-primary);
}

.card-back {
  background: white;
  transform: rotateY(180deg);
  border: 2px solid #e0e0e0;
}

.card-container:hover .card-front {
  background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
}

@media (max-width: 600px) {
  .card-face {
    font-size: 1.8rem;
  }
}
</style>

