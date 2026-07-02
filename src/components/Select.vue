<script setup lang="ts">
import { computed, ref, useModel, onMounted, onBeforeUnmount } from 'vue'

export interface SelectOption {
  label: string
  value: string | number
}

export interface SelectProps {
  modelValue: string | number | Array<string | number>
  name: string
  options: SelectOption[]
  error?: string
  placeholder?: string
  fullWidth?: boolean
  multiple?: boolean
  showSelectAll?: boolean
  selectAllLabel?: string
}

const props = defineProps<SelectProps>()
const emit = defineEmits(['update:modelValue'])
const model = useModel(props, 'modelValue')

const isOpen = ref(false)
const rootRef = ref<HTMLElement | null>(null)

const selectedValues = computed<Array<string | number>>(() =>
  props.multiple ? (Array.isArray(model.value) ? model.value : []) : [],
)

const displayLabel = computed(() => {
  if (props.multiple) {
    const count = selectedValues.value.length
    if (count === 0) return props.placeholder || 'Select...'
    if (count === props.options.length) return props.selectAllLabel || 'All selected'
    if (count === 1) {
      const opt = props.options.find((o) => o.value === selectedValues.value[0])
      return opt?.label ?? ''
    }
    return `Selected: ${count}`
  }
  const opt = props.options.find((o) => o.value === model.value)

  return opt?.label ?? props.placeholder ?? ''
})

const isAllSelected = computed(
  () => props.options.length > 0 && selectedValues.value.length === props.options.length,
)

const toggleOpen = () => {
  isOpen.value = !isOpen.value
}

const closeDropdown = () => {
  isOpen.value = false
}

const selectSingle = (value: string | number) => {
  model.value = value
  closeDropdown()
}

const toggleValue = (value: string | number) => {
  const current = selectedValues.value
  model.value = current.includes(value) ? current.filter((v) => v !== value) : [...current, value]
}

const toggleSelectAll = () => {
  model.value = isAllSelected.value ? [] : props.options.map((o) => o.value)
}

const onClickOutside = (event: MouseEvent) => {
  if (rootRef.value && !rootRef.value.contains(event.target as Node)) {
    closeDropdown()
  }
}

onMounted(() => document.addEventListener('click', onClickOutside))
onBeforeUnmount(() => document.removeEventListener('click', onClickOutside))
</script>

<template>
  <div
    ref="rootRef"
    class="Select"
    :class="{ 'Select--fullWidth': fullWidth }"
  >
    <button
      type="button"
      class="Select__Field"
      :class="{
        'Select__Field--fullWidth': fullWidth,
        'Select__Field--error': error,
        'Select__Field--open': isOpen,
      }"
      @click="toggleOpen"
    >
      <span class="Select__Value">{{ displayLabel }}</span>
      <span class="Select__Arrow" />
    </button>

    <div
      v-if="isOpen"
      class="Select__Dropdown"
    >
      <template v-if="!multiple">
        <div
          v-for="option in options"
          :key="option.value"
          class="Select__Option"
          :class="{ 'Select__Option--selected': option.value === model }"
          @click="selectSingle(option.value)"
        >
          {{ option.label }}
        </div>
      </template>

      <template v-else>
        <label
          v-if="showSelectAll"
          class="Select__Option Select__Option--checkbox"
        >
          <input
            type="checkbox"
            :checked="isAllSelected"
            @change="toggleSelectAll"
          />
          {{ selectAllLabel || 'Выбрать все' }}
        </label>

        <label
          v-for="option in options"
          :key="option.value"
          class="Select__Option Select__Option--checkbox"
        >
          <input
            type="checkbox"
            :checked="selectedValues.includes(option.value)"
            @change="toggleValue(option.value)"
          />
          {{ option.label }}
        </label>
      </template>
    </div>

    <select
      v-model="model"
      :name="name"
      :multiple="multiple"
      class="Select__Native"
      tabindex="-1"
      aria-hidden="true"
    >
      <option
        v-for="option in options"
        :key="option.value"
        :value="option.value"
      >
        {{ option.label }}
      </option>
    </select>

    <span
      v-if="error"
      class="Select__Error"
    >
      {{ error }}
    </span>
  </div>
</template>

<style lang="scss">
.Select {
  position: relative;
  display: inline-block;

  &--fullWidth {
    display: block;
    width: 100%;
  }

  &__Native {
    position: absolute;
    width: 1px;
    height: 1px;
    opacity: 0;
    pointer-events: none;
  }

  &__Field {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: auto;
    padding: 10px 12px;
    border-radius: var(--radius-md);
    font-size: var(--font-size-md);
    line-height: var(--line-height-md);
    color: var(--color-text-main);
    background-color: var(--color-bg-surface);
    border: none;
    cursor: pointer;
    text-align: left;

    &--fullWidth {
      display: flex;
      width: 100%;
    }

    &--error {
      border-color: var(--color-text-error);
      box-shadow: 0 0 0 3px rgba(from var(--color-text-error) r g b / 0.2);
    }

    &--open {
      border-color: var(--color-primary, #4a90d9);
      box-shadow: 0 0 0 3px rgba(from var(--color-primary, #4a90d9) r g b / 0.2);
    }
  }

  &__Value {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__Arrow {
    margin-left: 8px;
    width: 10px;
    height: 6px;
    flex-shrink: 0;
    background: currentColor;
    clip-path: polygon(0 0, 100% 0, 50% 100%);
  }

  &__Dropdown {
    position: absolute;
    z-index: 20;
    top: calc(100% + 4px);
    left: 0;
    right: 0;
    max-height: 240px;
    overflow-y: auto;
    padding: 4px;
    border-radius: var(--radius-md);
    background-color: var(--color-bg-surface);
    border: none;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
  }

  &__Option {
    padding: 8px 10px;
    border-radius: calc(var(--radius-md) - 2px);
    cursor: pointer;
    font-size: var(--font-size-md);

    &:hover {
      background-color: var(--color-bg-hover, rgba(0, 0, 0, 0.05));
    }

    &--selected {
      background-color: var(--color-primary, #4a90d9);
      color: #fff;
    }

    &--checkbox {
      display: flex;
      align-items: center;
      gap: 8px;

      input {
        margin: 0;
      }
    }
  }

  &__Error {
    display: inline-block;
    margin-top: 5px;
    font-size: var(--font-size-sm);
    color: var(--color-text-error);
  }
}
</style>
