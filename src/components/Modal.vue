<script setup lang="ts">
import { watch, useTemplateRef } from 'vue'

export interface ModalProps {
  isOpen: boolean
  title?: string
}

const props = defineProps<ModalProps>()

const emit = defineEmits(['close'])

const dialogRef = useTemplateRef<HTMLDialogElement>('modal')

const handleBackdropClick = (event: MouseEvent) => {
  if (event.target === dialogRef.value) {
    handleClose()
  }
}

const handleClose = () => emit('close')

watch(
  () => props.isOpen,
  (newValue) => {
    const dialog = dialogRef.value
    if (!dialog) return

    if (newValue) {
      dialog.showModal()
    } else {
      dialog.close()
    }
  },
  { immediate: true },
)
</script>

<template>
  <Teleport to="body">
    <dialog
      ref="modal"
      class="Modal"
      @cancel.prevent="handleClose"
      @click="handleBackdropClick"
    >
      <div class="Modal__Wrapper">
        <header class="Modal__Header">
          <h3
            class="Modal__Title"
            v-if="title"
          >
            {{ title }}
          </h3>

          <button
            type="button"
            class="Modal__CloseBtn"
            @click="handleClose"
            aria-label="Close modal"
          >
            &times;
          </button>
        </header>

        <div class="Modal__Content">
          <slot />
        </div>
      </div>
    </dialog>
  </Teleport>
</template>

<style lang="scss">
.Modal {
  border: none;
  padding: 0;
  border-radius: var(--radius-md);
  background-color: var(--color-bg-surface);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  max-width: 500px;
  width: 100%;
  overflow: visible;

  &::backdrop {
    background-color: rgba(0, 0, 0, 0.4);
    backdrop-filter: blur(4px);
  }

  &__Wrapper {
    padding: 24px;
    display: flex;
    flex-direction: column;
    gap: 16px;
    background-color: var(--color-bg-subtle);
  }

  &__Header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid var(--color-bg-muted);
    padding-bottom: 12px;
  }

  &__Title {
    margin: 0;
    font-size: var(--font-size-lg);
    font-weight: var(--font-weight-bold);
    color: var(--color-text-main);
  }

  &__CloseBtn {
    background: none;
    border: none;
    font-size: 24px;
    line-height: 1;
    cursor: pointer;
    color: var(--color-text-muted);
    padding: 4px;
    transition: color 0.2s;

    &:hover {
      color: var(--color-brand-destructive);
    }
  }

  &__Content {
    font-size: var(--font-size-md);
    color: var(--color-text-main);
  }
}
</style>
