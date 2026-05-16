<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { allLessons, chapters } from '../data/lessons'
import TypingEditor from '../components/typing/TypingEditor.vue'
import { completeLesson } from '../composable/useProgress'

const router = useRouter()
const route = useRoute()
const lesson = allLessons.find(l => l.id === route.params.id)
const chapter = chapters.find(c => c.lessons.some(l => l.id === lesson?.id))
const isLastLessonOfChapter = chapter?.lessons.at(-1)?.id === lesson?.id

const currentIndex = ref(0)
const currentExercise = computed(() => lesson.exercises[currentIndex.value])

function nextExercise() {
  if (currentIndex.value < lesson.exercises.length - 1) {
    currentIndex.value++
  } else {
    completeLesson(lesson)
    if (isLastLessonOfChapter && chapter?.quiz?.length) {
      router.push(`/quiz/${chapter.id}`)
    } else {
      router.push('/results')
    }
  }
}
</script>

<template>
  <div v-if="lesson" class="lesson">
    <header class="lesson-header">
      <span class="lesson-progress">{{ currentIndex + 1 }} / {{ lesson.exercises.length }}</span>
      <h1>{{ lesson.title }}</h1>
    </header>

    <div class="exercise">
      <p class="concept">{{ currentExercise.concept }}</p>
      <p v-if="currentExercise.explanation" class="explanation">{{ currentExercise.explanation }}</p>
      <TypingEditor :code="currentExercise.code" @completed="nextExercise" />
    </div>
  </div>

  <div v-else class="lesson">
    <p>Leçon non trouvée.</p>
  </div>
</template>

<style scoped>
.lesson {
  padding: 48px 0;
}

.lesson-header {
  margin-bottom: 40px;
}

.lesson-header h1 {
  margin: 8px 0 0;
  font-size: 32px;
  color: var(--text-h);
}

.lesson-progress {
  font-family: var(--mono);
  font-size: 13px;
  color: var(--accent);
}

.exercise {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.concept {
  font-size: 20px;
  font-weight: 500;
  color: var(--text-h);
}

.explanation {
  font-size: 15px;
  color: var(--text);
  padding: 12px 16px;
  background: var(--accent-bg);
  border-left: 3px solid var(--accent-border);
  border-radius: 4px;
}
</style>
