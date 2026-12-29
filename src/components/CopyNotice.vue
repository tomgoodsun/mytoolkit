<template>
  <Teleport to="body">
    <div class="copy-notice-area" role="status">
      <Transition name="copy-notice">
        <div v-if="notice.visible" class="copy-notice">
          <template v-if="notice.succeeded">
            <div class="copy-notice-title">Copied to clipboard</div>
            <div class="copy-notice-preview">{{ notice.preview }}</div>
          </template>
          <div v-else class="copy-notice-title">Nothing to copy</div>
        </div>
      </Transition>
    </div>
  </Teleport>
</template>

<script>
import { copyNotice } from '@/libraries/useClipboard.js'

export default {
  name: 'CopyNotice',
  setup() {
    return { notice: copyNotice }
  }
}
</script>

<style>
/* Above Bootstrap modals (1055), without blocking clicks */
.copy-notice-area {
  align-items: center;
  display: flex;
  inset: 0;
  justify-content: center;
  pointer-events: none;
  position: fixed;
  z-index: 2000;
}
.copy-notice {
  background: rgba(0, 0, 0, 0.85);
  border-radius: 8px;
  color: #fff;
  max-width: min(80vw, 600px);
  padding: 1rem 1.5rem;
  text-align: center;
}
.copy-notice-title { font-weight: bold; }
.copy-notice-preview {
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 5;
  display: -webkit-box;
  font-family: Monaco, Consolas, 'Courier New', monospace;
  margin-top: 0.5rem;
  overflow: hidden;
  overflow-wrap: anywhere;
  white-space: pre-wrap;
}
.copy-notice-enter-active, .copy-notice-leave-active { transition: opacity 0.3s ease; }
.copy-notice-enter-from, .copy-notice-leave-to { opacity: 0; }
</style>
