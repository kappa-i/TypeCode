import { ref, computed, watch } from "vue";
import { XP_PER_LEVEL } from "../data/lessons";

const xp = ref(parseInt(localStorage.getItem("xp") ?? "0", 10));
const lastXpGained = ref(0);

const level = computed(() => Math.floor(xp.value / XP_PER_LEVEL) + 1);
const xpInCurrentLevel = computed(() => xp.value % XP_PER_LEVEL);
const xpToNextLevel = XP_PER_LEVEL;

watch(xp, (val) => localStorage.setItem("xp", val));

function completeLesson(lesson) {
  lastXpGained.value = lesson.xpReward ?? 0;
  xp.value += lastXpGained.value;
}

function addXp(amount) {
  lastXpGained.value = amount;
  xp.value += amount;
}

export { xp, level, xpInCurrentLevel, xpToNextLevel, lastXpGained, completeLesson };
