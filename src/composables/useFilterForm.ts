import { useForm, useField } from 'vee-validate'

export enum TodoStatus {
  ALL = 'all',
  COMPLETED = 'completed',
  UNCOMPLETED = 'uncompleted',
  FAVORITE = 'favorite',
}

export interface FilterFormValues {
  'userId[]': number[]
  status: TodoStatus | ''
  title: string
}

export function useFilterForm(
  onSubmitCallback: (values: FilterFormValues) => void | Promise<void>,
  defaults?: Partial<FilterFormValues>,
) {
  const initialValues: FilterFormValues = {
    'userId[]': [],
    status: '',
    title: '',
  }

  const { handleSubmit, meta, resetForm } = useForm<FilterFormValues>({
    initialValues: {
      ...initialValues,
      ...defaults,
    },
  })

  const { value: userIds } = useField<number[]>('userId[]')
  const { value: status } = useField<FilterFormValues['status']>('status')
  const { value: title } = useField<string>('title')

  const submitForm = handleSubmit((values) => {
    onSubmitCallback(values)
  })

  const clearForm = () => {
    resetForm({
      values: initialValues,
    })
  }

  return {
    userIds,
    status,
    title,
    submitForm,
    clearForm,
  }
}
