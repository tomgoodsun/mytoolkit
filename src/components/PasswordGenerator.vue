<template>
  <BRow>
    <BCol cols="12" md="6" class="input-area">
      <BFormGroup id="input-group-min" label="Min Length:" label-for="min-exclude">
        <BFormInput
          id="min-exclude"
          name="min-exclude"
          v-model.number="minLength"
          type="number"
          min="1"
        ></BFormInput>
      </BFormGroup>

      <BFormGroup id="input-group-max" label="Max Length:" label-for="max-exclude">
        <BFormInput
          id="max-exclude"
          name="max-exclude"
          v-model.number="maxLength"
          type="number"
          min="1"
        ></BFormInput>
      </BFormGroup>

      <BFormGroup id="input-group-settings" label="Setting:" label-for="settings">
        <BFormCheckbox
          v-for="form in forms"
          v-model="checked"
          :key="form.id"
          :value="form.id"
          name="settings"
        >
          {{ form.name }}
        </BFormCheckbox>
      </BFormGroup>

      <BFormGroup id="input-group-symbol-count" label="Number of Symbols:" label-for="symbol-count">
        <BFormInput
          id="symbol-count"
          name="symbol-count"
          v-model.number="symbolCount"
          type="number"
          min="0"
          :disabled="!checked.includes('symbols')"
        ></BFormInput>
        <small>Reduced automatically if the password is too short.</small>
      </BFormGroup>

      <BFormGroup id="input-group-exclude" label="Exclude Chars:" label-for="exclude">
        <BFormInput
          id="exclude"
          name="exclude"
          v-model="excludeChars"
        ></BFormInput>
      </BFormGroup>

      <BFormGroup id="input-group-num" label="Sampling Num:" label-for="num">
        <BFormInput
          id="num"
          name="num"
          v-model.number="samplingNum"
          type="number"
          min="1"
          max="1000"
        ></BFormInput>
      </BFormGroup>

      <BButton variant="outline-primary" name="generate" @click="generate()">Generate</BButton>

    </BCol>
    <BCol cols="12" md="6" class="result-area mt-3 mt-md-0">
      <h3>Password Results</h3>
      <h4>
        Drawn
        <BButton
          variant="primary"
          size="sm"
          name="generate"
          @click="draw()"
        >
          Draw from results
        </BButton>
        <BButton
          variant="light"
          size="sm"
          class="clipboard"
          data-clipboard-target="#drawn-result"
          title="Copy to clipboard"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-clipboard" viewBox="0 0 16 16">
            <path d="M4 1.5H3a2 2 0 0 0-2 2V14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V3.5a2 2 0 0 0-2-2h-1v1h1a1 1 0 0 1 1 1V14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1h1z"/>
            <path d="M9.5 1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5zm-3-1A1.5 1.5 0 0 0 5 1.5v1A1.5 1.5 0 0 0 6.5 4h3A1.5 1.5 0 0 0 11 2.5v-1A1.5 1.5 0 0 0 9.5 0z"/>
          </svg> Copy
        </BButton>
        <BButton variant="light" size="sm" class="stock" @click="stock()">Stock</BButton>
      </h4>
      <div id="drawn-result">
        {{ drawnPassword }}
      </div>
      <h4>Generated</h4>
      <div class="generated-tools">
        <label for="sort-order">Sort:</label>
        <BFormSelect
          id="sort-order"
          name="sort-order"
          v-model="sortOrder"
          :options="sortOptions"
          size="sm"
        ></BFormSelect>
        <BButton
          v-for="separator in copySeparators"
          :key="separator.id"
          variant="light"
          size="sm"
          class="clipboard-all"
          :data-separator="separator.id"
          :disabled="passwords.length === 0"
          :title="`Copy all passwords separated by ${separator.id}`"
        >
          Copy All ({{ separator.name }})
        </BButton>
      </div>
      <div id="result-area">
        <ul id="result">
          <li
           v-for="password in sortedPasswords"
           :key="password.id"
           :class="{'is-selected': password.isSelected}"
           class="password"
          >
            {{ password.password }}
          </li>
        </ul>
      </div>

      <h4>
        Stock
        <BButton
          variant="light"
          size="sm"
          class="clipboard"
          data-clipboard-target="#password-stocker"
          title="Copy to clipboard"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-clipboard" viewBox="0 0 16 16">
            <path d="M4 1.5H3a2 2 0 0 0-2 2V14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V3.5a2 2 0 0 0-2-2h-1v1h1a1 1 0 0 1 1 1V14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1h1z"/>
            <path d="M9.5 1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5zm-3-1A1.5 1.5 0 0 0 5 1.5v1A1.5 1.5 0 0 0 6.5 4h3A1.5 1.5 0 0 0 11 2.5v-1A1.5 1.5 0 0 0 9.5 0z"/>
          </svg> Copy
        </BButton>
        <BButton
          variant="light"
          size="sm"
          class="clear-stock"
          @click="clearStock()"
        >
          Clear
        </BButton>
      </h4>

      <BFormTextarea
        id="password-stocker"
        v-model="stockedPasswords"
        readonly
      ></BFormTextarea>
     </BCol>
  </BRow>
</template>

<script>
import { ref, computed, onMounted, onBeforeUnmount, onUpdated } from 'vue'
import { BRow, BCol, BButton, BFormCheckbox, BFormGroup, BFormInput, BFormSelect, BFormTextarea } from 'bootstrap-vue-next'
import Clipboard from 'clipboard'
import { randomPassword } from 'secure-random-password'

export default {
  components: {
    BRow, BCol, BButton, BFormCheckbox, BFormGroup, BFormInput, BFormSelect, BFormTextarea
  },
  setup() {
    const forms = ref([
      { id: 'length', name: 'Length' },
      { id: 'numbers', name: 'Include Numbers' },
      { id: 'symbols', name: 'Include Symbols' },
      { id: 'excludeSimilarCharacters', name: 'Exclude Similar Characters' },
      { id: 'noDuplicateCharacters', name: 'No Duplicate Characters' },
      { id: 'exclude', name: 'Exclude' },
      { id: 'strict', name: 'Strict' }
    ])

    const checked = ref(['length', 'numbers', 'symbols', 'excludeSimilarCharacters', 'exclude', 'strict'])
    const minLength = ref(6)
    const maxLength = ref(10)
    const symbolCount = ref(3)
    const excludeChars = ref('')
    const samplingNum = ref(100)
    const passwords = ref([])
    const drawnPassword = ref('')
    const stockedPasswords = ref('')

    const sortOptions = [
      { value: 'none', text: 'Unsorted' },
      { value: 'asc', text: 'A → Z' },
      { value: 'desc', text: 'Z → A' }
    ]
    const sortOrder = ref('none')
    const collator = new Intl.Collator('en')

    // Passwords in the order they are displayed (the generated order is kept in `passwords`)
    const sortedPasswords = computed(() => {
      if (sortOrder.value === 'none') return passwords.value
      const direction = sortOrder.value === 'asc' ? 1 : -1
      return [...passwords.value].sort((a, b) => direction * collator.compare(a.password, b.password))
    })

    const copySeparators = [
      { id: 'space', name: 'Space', value: ' ' },
      { id: 'newline', name: 'Newline', value: '\n' }
    ]

    const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min

    // Pick up to `count` distinct characters at random
    const pickUnique = (characters, count) => {
      const pool = [...new Set(characters)]
      const picked = []
      while (picked.length < count && pool.length > 0) {
        picked.push(pool.splice(getRandomInt(0, pool.length - 1), 1)[0])
      }
      return picked
    }

    const generate = () => {
      drawnPassword.value = ''
      const passwordList = []
      const options = {
        length: 10,
        characters: []
      }

      // Ensure min/max are integers
      const min = parseInt(minLength.value) || 6
      const max = parseInt(maxLength.value) || 10
      const samples = parseInt(samplingNum.value) || 100
      const parsedSymbolCount = parseInt(symbolCount.value)
      const requestedSymbols = Number.isNaN(parsedSymbolCount) ? 3 : Math.max(0, parsedSymbolCount)

      // Build character set based on checked options
      if (checked.value.includes('numbers')) {
        options.characters.push({ characters: '0123456789' })
      }
      // Symbols are kept apart from the other sets because their count is fixed
      let symbols = checked.value.includes('symbols') ? '!@#$%^&*()_+-=[]{}|;:,.<>?' : ''

      // Always include letters unless explicitly excluded
      let letters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'

      // Exclude similar characters if option is checked
      if (checked.value.includes('excludeSimilarCharacters')) {
        // Remove visually similar characters: i, l, L, I, |, o, O, 0, 1
        letters = letters.replace(/[ilLI|oO01]/g, '')
        symbols = symbols.replace(/[ilLI|oO01]/g, '')
        // Also remove from numbers if they're included
        if (options.characters.length > 0) {
          options.characters = options.characters.map(charSet => ({
            characters: charSet.characters.replace(/[ilLI|oO01]/g, '')
          }))
        }
      }

      // Exclude custom characters
      if (checked.value.includes('exclude') && excludeChars.value) {
        const excludeList = excludeChars.value.split('')
        excludeList.forEach(char => {
          const escapedChar = char.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
          letters = letters.replace(new RegExp(escapedChar, 'g'), '')
          symbols = symbols.replace(new RegExp(escapedChar, 'g'), '')
          // Also exclude from other character sets
          if (options.characters.length > 0) {
            options.characters = options.characters.map(charSet => ({
              characters: charSet.characters.replace(new RegExp(escapedChar, 'g'), '')
            }))
          }
        })
      }

      options.characters.push({ characters: letters })

      const noDuplicates = checked.value.includes('noDuplicateCharacters')

      for (let i = 0; i < samples; i++) {
        options.length = getRandomInt(min, max)
        // Leave room for at least one character of each of the other sets
        const symbolLength = symbols
          ? Math.max(0, Math.min(requestedSymbols, options.length - options.characters.length))
          : 0
        let password = ''
        try {
          if (noDuplicates) {
            // Generate password without duplicate characters
            const allChars = options.characters.map(c => c.characters).join('')
            const pickedSymbols = pickUnique(symbols, symbolLength)
            const pickedOthers = pickUnique(allChars, options.length - pickedSymbols.length)
            const picked = pickedSymbols.concat(pickedOthers)

            // Picking every character again shuffles them
            password = pickUnique(picked, picked.length).join('')
          } else {
            const characters = symbolLength > 0
              ? [...options.characters, { characters: symbols, exactly: symbolLength }]
              : options.characters
            password = randomPassword({ ...options, characters })
          }
        } catch (e) {
          // If character set is empty, use default
          password = randomPassword({ length: options.length })
        }
        passwordList.push({ id: i, password: password, isSelected: false })
      }
      passwords.value = passwordList
    }

    const draw = () => {
      if (passwords.value.length > 0) {
        passwords.value.forEach(p => { p.isSelected = false })
        const index = getRandomInt(0, passwords.value.length - 1)
        passwords.value[index].isSelected = true
        drawnPassword.value = passwords.value[index].password
      }
    }

    const stock = () => {
      if (drawnPassword.value.length > 0) {
        const arr = stockedPasswords.value.split('\n')
        if (arr.includes(drawnPassword.value)) {
          alert('This word is already stocked.')
          return
        }
        stockedPasswords.value += drawnPassword.value + '\n'
        const stocker = document.querySelector('#password-stocker')
        if (stocker) stocker.scrollTop = stocker.scrollHeight
      }
    }

    const clearStock = () => { stockedPasswords.value = '' }

    let clipboards = []

    onMounted(() => {
      clipboards = [
        new Clipboard('.clipboard'),
        new Clipboard('.clipboard-all', {
          text: trigger => {
            const separator = copySeparators.find(s => s.id === trigger.dataset.separator)
            return sortedPasswords.value.map(p => p.password).join(separator.value)
          }
        })
      ]
    })

    onBeforeUnmount(() => { clipboards.forEach(clipboard => clipboard.destroy()) })

    onUpdated(() => {
      const area = document.querySelector('#result-area')
      const result = document.querySelector('#result')
      const selected = document.querySelector('#result .is-selected')

      if (area) {
        area.scrollTop = 0
        if (selected && result) {
          const pPos = result.getBoundingClientRect()
          const cPos = selected.getBoundingClientRect()
          area.scrollTop = cPos.top - pPos.top
        }
      }
    })

    return { forms, checked, minLength, maxLength, symbolCount, excludeChars, samplingNum, passwords, sortOptions, sortOrder, sortedPasswords, copySeparators, drawnPassword, stockedPasswords, generate, draw, stock, clearStock }
  }
}
</script>

<style>
#result-area { border: 1px solid #eee; height: 200px; margin-bottom: 10px; min-height: 100px; overflow-y: scroll; }
.generated-tools { align-items: center; display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 5px; }
.generated-tools select { width: auto; }
#result { list-style: none; margin: 0; padding: 0; }
#drawn-result, #result .password { background: #eee; color: #666; display: inline-block; font: 12px Monaco, monospace; margin: 3px 2px; padding: 3px 5px; }
#result .is-selected { background: #666; color: #eee; }
#drawn-result { display: block; font-size: 30px; height: 1.5em; min-height: 1.5em; text-align: center; }
#password-stocker { font-family: Monaco, monospace; font-size: 100%; height: 100px; min-height: 100px; }
#input-group-settings label { margin-bottom: 0; margin-top: 0; }
.input-area label:not(.form-check-label), #input-group-settings label[for="settings"] { margin-bottom: 0; margin-top: 10px; }
.input-area button[name="generate"] { margin-top: 1rem; }
.result-area button { margin-left: 5px !important; }

.form-label {
  margin-bottom: 0 !important;
}

label[for="min-exclude"],
label[for="max-exclude"],
label[for="exclude"],
label[for="num"] {
  margin-bottom: 0 !important;
}
</style>
