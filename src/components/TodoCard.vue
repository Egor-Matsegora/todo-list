<script setup lang="ts">
import type { Todo } from '@/types/todo'
import Button, { type ButtonThemes } from './Button.vue'
import { computed } from 'vue'
import Card from './Card.vue'

export interface TodoCardProps {
  item: Todo
  inFavorite: boolean
  updateLoading: boolean
}

const props = defineProps<TodoCardProps>()
const emit = defineEmits(['favoriteClick', 'completeClick'])

const completedText = computed<string>(() => (props.item.completed ? 'Completed' : 'Uncompleted'))
const completedTheme = computed<ButtonThemes>(() =>
  props.item.completed ? 'primary' : 'destructive',
)
const favoriteText = computed<string>(() => (props.inFavorite ? 'In favorite' : 'To favorite'))
</script>

<template>
  <Card
    class="TodoCard"
    :key="props.item.id"
    :title="props.item.title"
    :fixed-width="false"
  >
    <div class="TodoCard__Content">
      <Button
        :text="completedText"
        :theme="completedTheme"
        :loading="props.updateLoading"
        @click="emit('completeClick')"
      />
      <Button
        :text="favoriteText"
        @click="emit('favoriteClick')"
      />
    </div>
  </Card>
</template>

<style lang="scss" scoped>
.TodoCard {
  &__Content {
    height: 100%;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 10px;
  }
}
</style>
