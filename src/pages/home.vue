<script setup>
import { chapters } from '../data/lessons/index.js'
import { useRouter } from 'vue-router'
import { level, xp, xpInCurrentLevel, xpToNextLevel } from '../composable/useProgress'

const router = useRouter()

const totalLessons = chapters.reduce((acc, c) => acc + c.lessons.length, 0)
</script>

<template>
  <div class="home">

    <header class="hero">
      <div class="hero-badge">JavaScript</div>
      <h1>Apprends en tapant.</h1>
      <p class="hero-sub">{{ chapters.length }} chapitres · {{ totalLessons }} leçons</p>

      <div class="player-level">
        <span class="level-label">Niveau {{ level }}</span>
        <div class="xp-bar">
          <div class="xp-fill" :style="{ width: (xpInCurrentLevel / xpToNextLevel * 100) + '%' }" />
        </div>
        <span class="xp-text">{{ xp }} / {{ xpToNextLevel }} XP</span>
      </div>
    </header>

    <div class="chapters">
      <div v-for="chapter in chapters" :key="chapter.id" class="chapter">

        <div class="chapter-header">
          <span class="chapter-icon">{{ chapter.icon }}</span>
          <h2>{{ chapter.title }}</h2>
        </div>

        <div class="lesson-list">
          <div
            v-for="(lesson, index) in chapter.lessons"
            :key="lesson.id"
            class="lesson-row"
            @click="router.push(`/lesson/${lesson.id}`)"
          >
            <div class="lesson-num">{{ index + 1 }}</div>
            <span class="lesson-title">{{ lesson.title }}</span>
            <span class="lesson-xp">+{{ lesson.xpReward }} XP</span>
          </div>
        </div>

      </div>
    </div>

  </div>
</template>

<style scoped>
.home {
  padding: 64px 0 80px;
}

.hero {
  margin-bottom: 56px;
}

.hero-badge {
  display: inline-block;
  font-family: var(--mono);
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 99px;
  background: var(--accent-bg);
  color: var(--accent);
  border: 1px solid var(--accent-border);
  margin-bottom: 20px;
}

.hero h1 {
  font-size: 48px;
  font-weight: 600;
  letter-spacing: -1.5px;
  color: var(--text-h);
  margin: 0 0 12px;
  line-height: 1.1;
}

.hero-sub {
  color: var(--text);
  font-size: 14px;
  font-family: var(--mono);
  margin-bottom: 20px;
}

.player-level {
  display: flex;
  align-items: center;
  gap: 12px;
  max-width: 320px;
}

.level-label {
  font-family: var(--mono);
  font-size: 13px;
  color: var(--text-h);
  white-space: nowrap;
}

.xp-bar {
  flex: 1;
  height: 6px;
  background: var(--accent-bg);
  border-radius: 4px;
  overflow: hidden;
}

.xp-fill {
  height: 100%;
  background: var(--accent);
  border-radius: 4px;
  transition: width 0.5s ease;
}

.xp-text {
  font-family: var(--mono);
  font-size: 12px;
  color: var(--text);
  white-space: nowrap;
}

.chapters {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.chapter-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.chapter-icon {
  font-size: 20px;
}

.chapter-header h2 {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-h);
  margin: 0;
  letter-spacing: -0.3px;
}

.lesson-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-left: 4px;
}

.lesson-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border: 1px solid var(--border);
  border-radius: 10px;
  cursor: pointer;
  transition: border-color 0.15s, transform 0.1s, box-shadow 0.15s;
  background: var(--bg);
}

.lesson-row:hover {
  border-color: var(--accent-border);
  box-shadow: var(--shadow);
  transform: translateX(4px);
}

.lesson-num {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--accent-bg);
  color: var(--accent);
  font-size: 11px;
  font-family: var(--mono);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.lesson-title {
  flex: 1;
  font-size: 15px;
  color: var(--text-h);
}

.lesson-xp {
  font-family: var(--mono);
  font-size: 12px;
  color: var(--accent);
  opacity: 0.7;
}
</style>
