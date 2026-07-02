import { useForm, useField } from 'vee-validate'
import * as yup from 'yup'
import { Errors } from '@/constants/errors'
import { computed } from 'vue'
import type { CreateTodoRequest } from '@/types/todo'

export function useCreateTodoForm(
  onSubmitCallback: (values: CreateTodoRequest) => void | Promise<void>,
) {
  const schema = yup.object({
    userId: yup
      .number()
      .transform((value, originalValue) => (originalValue === '' ? undefined : value))
      .typeError(Errors.INVALID_USER_ID)
      .required(Errors.REQUIRED),
    title: yup.string().required(Errors.REQUIRED),
  })

  const { handleSubmit, errors, meta } = useForm<Omit<CreateTodoRequest, 'completed'>>({
    validationSchema: schema,
  })

  const isValid = computed<boolean>(() => meta.value.valid)

  const { value: userId } = useField<string>('userId')
  const { value: title } = useField<string>('title')

  const submitForm = handleSubmit((values) => {
    onSubmitCallback({ ...values, completed: false })
  })

  return {
    userId,
    title,
    errors,
    isValid,
    submitForm,
  }
}
