<script setup>
import { useRouter } from 'vue-router'
import { level, xp, xpInCurrentLevel, xpToNextLevel, lastXpGained } from '../composable/useProgress'
const router = useRouter()
</script>

<template>
  <div class="results">
    <div class="results-card">
      <div class="icon">✓</div>
      <h1>Leçon terminée !</h1>
      <p class="xp-gained">+{{ lastXpGained }} XP</p>

      <div class="level-info">
        <span class="level-label">Niveau {{ level }}</span>
        <div class="xp-bar">
          <div class="xp-fill" :style="{ width: (xpInCurrentLevel / xpToNextLevel * 100) + '%' }" />
        </div>
        <span class="xp-text">{{ xpInCurrentLevel }} / {{ xpToNextLevel }} XP</span>
      </div>

      <button class="btn" @click="router.push('/')">Retour au home</button>
    </div>
  </div>
</template>

<style scoped>
.results {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
}

.results-card {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.icon {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: var(--accent-bg);
  border: 2px solid var(--accent-border);
  color: var(--accent);
  font-size: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
}

h1 {
  margin: 0;
  font-size: 28px;
  color: var(--text-h);
}

p {
  color: var(--text);
  margin: 0;
}

.xp-gained {
  font-size: 22px;
  font-weight: 600;
  color: var(--accent);
}

.level-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  width: 240px;
}

.level-label {
  font-family: var(--mono);
  font-size: 13px;
  color: var(--text);
}

.xp-bar {
  width: 100%;
  height: 8px;
  background: var(--accent-bg);
  border-radius: 4px;
  overflow: hidden;
}

.xp-fill {
  height: 100%;
  background: var(--accent);
  border-radius: 4px;
  transition: width 0.6s ease;
}

.xp-text {
  font-family: var(--mono);
  font-size: 12px;
  color: var(--text);
}

.btn {
  margin-top: 8px;
  padding: 12px 28px;
  background: var(--accent);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  cursor: pointer;
  transition: opacity 0.15s;
}

.btn:hover {
  opacity: 0.85;
}
</style>
