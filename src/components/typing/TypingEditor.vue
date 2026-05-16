<script setup>
import { ref, watch, onMounted } from 'vue'

const hiddenInput = ref(null)
const container = ref(null)

const props = defineProps({
  code: {
    type: String,
    required: true,
  }
})

const typed = ref('')
const emit = defineEmits(['completed'])

function onInput(e) {
  if (e.data) {
    typed.value += e.data
    hiddenInput.value.value = ''
  }
}

function onKeydown(e) {
  if (e.key === 'Tab') {
    e.preventDefault()
    typed.value += '  '
  } else if (e.key === 'Backspace') {
    e.preventDefault()
    typed.value = typed.value.slice(0, -1)
  } else if (e.key === 'Enter') {
    e.preventDefault()
    if (props.code[typed.value.length] === '\n') {
      typed.value += '\n'
    }
  }
}

function focusInput() {
  hiddenInput.value?.focus()
}

watch(() => props.code, () => {
  typed.value = ''
  focusInput()
})

onMounted(() => {
  focusInput()
})

watch(typed, (val) => {
  if (val === props.code) {
    emit('completed')
  }
})
</script>

<template>
  <div class="typing-wrapper" @click="focusInput">
    <textarea
      ref="hiddenInput"
      class="hidden-input"
      @input="onInput"
      @keydown="onKeydown"
      autocomplete="off"
      autocorrect="off"
      autocapitalize="off"
      spellcheck="false"
    />
    <div ref="container" class="typing-editor">
      <template v-for="(char, index) in code" :key="index">
        <span class="cursor" v-if="index === typed.length" />
        <span
          :class="{
            correct: typed[index] !== undefined && typed[index] === char,
            error: typed[index] !== undefined && typed[index] !== char,
            newline: char === '\n'
          }"
        >{{ typed[index] !== undefined && typed[index] !== char ? (char === '\n' ? '↵\n' : typed[index]) : (char === '\n' ? '↵\n' : char) }}</span>
      </template>
      <span class="cursor" v-if="typed.length >= code.length" />
    </div>
  </div>
</template>

<style scoped>
.typing-wrapper {
  position: relative;
}

.hidden-input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
  width: 1px;
  height: 1px;
  padding: 0;
  border: none;
  resize: none;
}

.typing-editor {
  font-family: var(--mono);
  font-size: 16px;
  line-height: 1.8;
  white-space: pre;
  padding: 24px;
  background: var(--code-bg);
  border: 1px solid var(--border);
  border-radius: 10px;
  outline: none;
  cursor: text;
  transition: border-color 0.15s;
}

.typing-wrapper:focus-within .typing-editor {
  border-color: var(--accent-border);
}

span {
  color: var(--text);
}

.correct {
  color: #22c55e;
}

.error {
  color: #ef4444;
  text-decoration: underline;
}

.newline {
  opacity: 0.3;
  font-size: 12px;
}

.cursor {
  display: inline-block;
  width: 2px;
  height: 1em;
  background: var(--accent);
  vertical-align: text-bottom;
  animation: blink 1s step-end infinite;
}

@keyframes blink {
  50% { opacity: 0; }
}
</style>
