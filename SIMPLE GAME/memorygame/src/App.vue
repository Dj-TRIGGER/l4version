<script setup lang="ts">
import { ref } from 'vue'
import AnimatedBackground from './components/AnimatedBackground.vue'
import MemoryBoard from './components/MemoryBoard.vue'

const currentTheme = ref<'dark' | 'light' | 'colorful'>('dark')
</script>

<template>
  <AnimatedBackground />
<main :class="currentTheme">
    <div class="theme-switcher">
      <button @click="currentTheme = 'dark'" :class="{ active: currentTheme === 'dark' }">🌙 Dark</button>
      <button @click="currentTheme = 'light'" :class="{ active: currentTheme === 'light' }">☀ Light</button>
      <button @click="currentTheme = 'colorful'" :class="{ active: currentTheme === 'colorful' }">🎨 Color</button>
    </div>
    <MemoryBoard />
  </main>
</template>

<style scoped>
main {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 1rem;
}
</style>
