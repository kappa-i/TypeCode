<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { chapters } from '../data/lessons'
import { addXp } from '../composable/useProgress'

const route = useRoute()
const router = useRouter()

const chapter = chapters.find(c => c.id === route.params.chapterId)
const questions = chapter?.quiz ?? []

const currentIndex = ref(0)
const selected = ref(null)
const answered = ref(false)
const xpEarned = ref(0)
const correctCount = ref(0)

const question = computed(() => questions[currentIndex.value])
const isLast = computed(() => currentIndex.value === questions.length - 1)
const isCorrect = computed(() => selected.value === question.value?.answer)

const options = computed(() => {
  if (question.value?.type === 'truefalse') return [true, false]
  return question.value?.options ?? []
})

function optionLabel(opt) {
  if (opt === true) return 'Vrai'
  if (opt === false) return 'Faux'
  return opt
}

function select(opt) {
  if (answered.value) return
  selected.value = opt
  answered.value = true
  if (opt === question.value.answer) {
    xpEarned.value += question.value.xpReward
    correctCount.value++
  }
}

function next() {
  if (isLast.value) {
    addXp(xpEarned.value)
    router.push('/results')
  } else {
    currentIndex.value++
    selected.value = null
    answered.value = false
  }
}
</script>

<template>
  <div class="quiz">
    <div class="quiz-card">
      <div class="quiz-meta">
        <span class="chapter-label">{{ chapter?.icon }} {{ chapter?.title }}</span>
        <span class="progress-label">{{ currentIndex + 1 }} / {{ questions.length }}</span>
      </div>

      <div class="progress-track">
        <div class="progress-fill" :style="{ width: ((currentIndex) / questions.length * 100) + '%' }" />
      </div>

      <p class="question">{{ question?.question }}</p>

      <div class="options" :class="question?.type">
        <button
          v-for="opt in options"
          :key="String(opt)"
          class="option"
          :class="{
            correct: answered && opt === question.answer,
            wrong: answered && opt === selected && opt !== question.answer,
            disabled: answered && opt !== selected && opt !== question.answer,
          }"
          @click="select(opt)"
        >
          {{ optionLabel(opt) }}
        </button>
      </div>

      <div v-if="answered" class="feedback">
        <span class="feedback-text" :class="isCorrect ? 'correct' : 'wrong'">
          {{ isCorrect ? '✓ Correct' : '✗ Incorrect' }}
          <span v-if="isCorrect" class="xp-bonus">+{{ question.xpReward }} XP</span>
        </span>
        <button class="btn-next" @click="next">
          {{ isLast ? 'Voir les résultats' : 'Question suivante' }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.quiz {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 64px 0 80px;
}

.quiz-card {
  width: 100%;
  max-width: 560px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.quiz-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.chapter-label {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-h);
}

.progress-label {
  font-family: var(--mono);
  font-size: 13px;
  color: var(--accent);
}

.progress-track {
  width: 100%;
  height: 4px;
  background: var(--accent-bg);
  border-radius: 2px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: var(--accent);
  border-radius: 2px;
  transition: width 0.3s ease;
}

.question {
  font-size: 20px;
  font-weight: 500;
  color: var(--text-h);
  line-height: 1.45;
  margin: 8px 0 0;
}

.options {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.options.truefalse {
  flex-direction: row;
}

.option {
  padding: 14px 18px;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: var(--bg);
  color: var(--text-h);
  font-size: 15px;
  text-align: left;
  cursor: pointer;
  transition: border-color 0.15s, background 0.15s;
}

.options.truefalse .option {
  flex: 1;
  text-align: center;
}

.option:hover:not(.disabled):not(.correct):not(.wrong) {
  border-color: var(--accent-border);
}

.option.correct {
  border-color: #4ade80;
  background: #4ade8012;
  color: #4ade80;
}

.option.wrong {
  border-color: #f87171;
  background: #f8717112;
  color: #f87171;
}

.option.disabled {
  opacity: 0.4;
  cursor: default;
}

.feedback {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 8px;
  border-top: 1px solid var(--border);
}

.feedback-text {
  font-size: 15px;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 10px;
}

.feedback-text.correct { color: #4ade80; }
.feedback-text.wrong   { color: #f87171; }

.xp-bonus {
  font-family: var(--mono);
  font-size: 13px;
  color: var(--accent);
}

.btn-next {
  padding: 10px 22px;
  background: var(--accent);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
  transition: opacity 0.15s;
}

.btn-next:hover { opacity: 0.85; }
</style>
