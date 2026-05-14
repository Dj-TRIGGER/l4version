<script setup lang="ts">
const elements = Array.from({ length: 25 }, (_, i) => {
  const types = ['bubble', 'bird', 'fly']
  const type = types[Math.floor(Math.random() * types.length)]
  return {
    id: i,
    type,
    size: 20 + Math.random() * 80,
    left: Math.random() * 100,
    delay: Math.random() * -20,
    duration: 15 + Math.random() * 20,
    opacity: 0.2 + Math.random() * 0.4,
  }
})
</script>

<template>
  <div class="animated-bg">
    <div
      v-for="el in elements"
      :key="el.id"
      :class="el.type"
      :style="{
        '--bubble-size': el.size + 'px',
        left: el.left + '%',
        animationDelay: el.delay + 's',
        animationDuration: el.duration + 's',
        opacity: el.opacity,
      }"
    >
      {{ el.type === 'bird' ? '🕊️' : el.type === 'fly' ? '🪰' : '' }}
    </div>
    <div class="gradient-overlay" />
  </div>
</template>

<style scoped>
.animated-bg {
  position: fixed;
  inset: 0;
  overflow: hidden;
  z-index: 0;
  background: linear-gradient(135deg, #ff6b6b, #4ecdc4, #45b7d1, #f9ca24, #f0932b);
  background-size: 400% 400%;
  animation: colorShift 15s ease infinite;
}

@keyframes colorShift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

.bubble {
  position: absolute;
  bottom: -150px;
  width: var(--bubble-size);
  height: var(--bubble-size);
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.3), transparent);
  filter: blur(1px);
  animation: floatUp linear infinite;
  pointer-events: none;
}

.bird {
  position: absolute;
  bottom: -100px;
  font-size: 1.5rem;
  animation: flyRight linear infinite;
  pointer-events: none;
}

.fly {
  position: absolute;
  bottom: -80px;
  font-size: 1rem;
  animation: flyLeft linear infinite;
  pointer-events: none;
}

@keyframes floatUp {
  0% { transform: translateY(0) rotate(0deg); opacity: 0; }
  10% { opacity: 1; }
  100% { transform: translateY(-120vh) rotate(360deg); opacity: 0; }
}

@keyframes flyRight {
  0% { transform: translateX(-20%) translateY(0); }
  100% { transform: translateX(120%) translateY(-50vh); }
}

@keyframes flyLeft {
  0% { transform: translateX(120%) translateY(0); }
  100% { transform: translateX(-20%) translateY(-30vh); }
}

.gradient-overlay {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 20% 80%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.1) 0%, transparent 50%);
  pointer-events: none;
}
</style>
