import { reactive, onMounted, onBeforeUnmount } from 'vue'
import Clipboard from 'clipboard'

const NOTICE_DURATION = 1500
const PREVIEW_LENGTH = 300

// Shared with CopyNotice.vue, which is placed once in App.vue
export const copyNotice = reactive({ visible: false, succeeded: true, preview: '' })

let hideTimer = null

const showCopyNotice = (text) => {
  copyNotice.succeeded = text.length > 0
  copyNotice.preview = text.length > PREVIEW_LENGTH ? text.slice(0, PREVIEW_LENGTH) + '…' : text
  copyNotice.visible = true
  clearTimeout(hideTimer)
  hideTimer = setTimeout(() => { copyNotice.visible = false }, NOTICE_DURATION)
}

/**
 * Enable copy buttons while the component is mounted, and show a notice of what was copied
 *
 * @param {String} selector
 * @param {Object} options clipboard.js options
 */
export function useClipboard(selector = '.clipboard', options = {}) {
  let clipboard = null

  onMounted(() => {
    clipboard = new Clipboard(selector, options)
    clipboard.on('success', evt => showCopyNotice(evt.text))
    // clipboard.js reports an error when there is no text to copy
    clipboard.on('error', () => showCopyNotice(''))
  })

  onBeforeUnmount(() => { clipboard.destroy() })
}
