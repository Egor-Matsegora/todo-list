import { useForm, useField } from 'vee-validate'
import * as yup from 'yup'
import { Errors } from '@/constants/errors'
import type { LoginFormValue } from '@/types/login'
import { computed } from 'vue'

export function useLoginForm(onSubmitCallback: (values: LoginFormValue) => void | Promise<void>) {
  const schema = yup.object({
    userName: yup
      .string()
      .required(Errors.REQUIRED)
      .matches(/^[a-zA-Z\s]+$/, Errors.INVALID_USER_NAME),

    phoneNumber: yup
      .string()
      .required(Errors.REQUIRED)
      .matches(/^[0-9+\-\s()]+$/, Errors.INVALID_PHONE_NUMBER),
  })

  const { handleSubmit, errors, meta } = useForm<LoginFormValue>({
    validationSchema: schema,
    initialValues: {
      userName: '',
      phoneNumber: '',
    },
  })

  const isValid = computed<boolean>(() => meta.value.valid)

  const { value: userName } = useField<string>('userName')
  const { value: phoneNumber } = useField<string>('phoneNumber')

  const submitForm = handleSubmit((values) => {
    onSubmitCallback(values)
  })

  return {
    userName,
    phoneNumber,
    errors,
    isValid,
    submitForm,
  }
}
