<script lang="ts" setup>
import Button from '@/components/Button.vue'
import CreateTodoModal from '@/components/CreateTodoModal.vue'
import FilterModal from '@/components/FilterModal.vue'
import Spinner from '@/components/Spinner.vue'
import TodoCard from '@/components/TodoCard.vue'
import { useFavorite } from '@/composables/useFavorite'
import type { FilterFormValues } from '@/composables/useFilterForm'
import { useFilterQuery } from '@/composables/useFilterQuery'
import { useTodoFilter } from '@/composables/useTodoFilter'
import { useTodosStore } from '@/stores/todos'
import type { CreateTodoRequest, Todo, TodosListParams, UpdateTodoRequest } from '@/types/todo'
import { storeToRefs } from 'pinia'
import { computed, onUnmounted, ref } from 'vue'

const todosStore = useTodosStore()
const { list, loading, createLoading, updatingItem, userIds } = storeToRefs(todosStore)
const { getList, create, update, clearState } = todosStore
const { isInFavorite, toggleFavorite, initFavoritesFromLocalStorage } = useFavorite()
const { filters, setFilters } = useFilterQuery()

const { filteredList } = useTodoFilter({ list, filters, getList, isInFavorite })

const isFilterOpen = ref<boolean>(false)
const isCreationOpen = ref<boolean>(false)

const userOptions = computed(() =>
  [...userIds.value]
    .sort((a, b) => a - b)
    .map((value) => ({
      value,
      label: String(value),
    })),
)

const handleCompleteItem = (item: Todo) => {
  const { completed, id } = item

  update({ id, completed })
}

const handleCreate = async (data: CreateTodoRequest) => {
  const user = await create(data)

  if (user) isCreationOpen.value = false
}

const handleFilter = async (data: FilterFormValues) => {
  await setFilters(data)
}

initFavoritesFromLocalStorage()

onUnmounted(() => clearState())
</script>

<template>
  <div class="List">
    <div class="List__Header">
      <h1 class="List__Title">Todos</h1>
      <div class="List__HeaderButtons">
        <Button
          text="Filter"
          @click="isFilterOpen = true"
        />
        <Button
          text="Create"
          @click="isCreationOpen = true"
        />
      </div>
    </div>
    <div class="List__Content">
      <div
        v-if="loading"
        class="List__LoaderWrapper"
      >
        <Spinner
          class="List__Loader"
          :diameter="50"
        />
      </div>
      <div
        v-else
        class="List__Grid"
      >
        <TodoCard
          v-for="item in filteredList"
          :key="item.id"
          :item="item"
          :in-favorite="isInFavorite(item.id)"
          :update-loading="updatingItem === item.id"
          @favorite-click="toggleFavorite(item.id)"
          @complete-click="handleCompleteItem(item)"
        />
      </div>
    </div>
  </div>
  <CreateTodoModal
    :is-open="isCreationOpen"
    :loading="createLoading"
    @close="isCreationOpen = false"
    @create="handleCreate($event)"
  />
  <FilterModal
    :is-open="isFilterOpen"
    :loading="loading"
    :user-options="userOptions"
    @close="isFilterOpen = false"
    @filter="handleFilter"
  />
</template>

<style lang="scss" scoped>
.List {
  padding: 20px;

  &__Header {
    position: sticky;
    top: 0;
    display: flex;
    align-items: center;
    margin-bottom: 20px;
    padding: 8px 0;
    background-color: var(--color-bg-main);
    z-index: 1;
  }

  &__Title {
    color: var(--color-text-on-accent);
  }

  &__HeaderButtons {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-left: auto;
  }

  &__LoaderWrapper {
    position: fixed;
    top: 0;
    left: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.4);
    backdrop-filter: blur(4px);
  }

  &__Grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 10px;
  }
}
</style>
