import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { TodoStatus, type FilterFormValues } from '@/composables/useFilterForm'

export function useFilterQuery() {
  const router = useRouter()
  const route = useRoute()

  const filters = computed<FilterFormValues>(() => ({
    'userId[]': Array.isArray(route.query['userId[]'])
      ? route.query['userId[]'].map(Number)
      : route.query['userId[]']
        ? [Number(route.query['userId[]'])]
        : [],
    status: typeof route.query.status === 'string' ? (route.query.status as TodoStatus) : '',
    title: typeof route.query.title === 'string' ? route.query.title : '',
  }))

  const setFilters = async (values: FilterFormValues) => {
    await router.replace({
      query: {
        'userId[]': values['userId[]'].length ? values['userId[]'].map(String) : undefined,
        status: values.status || undefined,
        title: values.title || undefined,
      },
    })
  }

  return {
    filters,
    setFilters,
  }
}
