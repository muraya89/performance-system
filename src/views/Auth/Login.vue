<script setup>
import AuthLayout from '../../Layouts/AuthLayout.vue'
import TextInput from '../../components/Shared/TextInput.vue'
import InputLabel from '../../components/Shared/InputLabel.vue'
import PrimaryButton from '@/components/Shared/PrimaryButton.vue'
import { useForm, useField } from 'vee-validate'
import * as yup from 'yup'
import { useMyFetch } from '../../composables/useMyFetch'
import { useRouter } from 'vue-router'

const { data: tasks, isFetching, error } = useMyFetch('/tasks')

const processing = false
const router = useRouter()
const schema = {
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup
    .string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
}
const { handleSubmit, errors } = useForm({
  validationSchema: schema,
})

const { value: email } = useField('email')
const { value: password } = useField('password')

const submitForm = handleSubmit(async (values) =>
{
  const { data, error } = await useMyFetch('/login', {
    method: 'POST',
    body: JSON.stringify(values),
  }).json()


  if (error.value) {
    return
  }

  if (data.value?.token) {
    localStorage.setItem('auth_token', data.value.token)
    localStorage.setItem('user', JSON.stringify(data.value.user))
    localStorage.setItem('user_role', data.value.user.role)
    router.push('/home')
  }
})
</script>

<template>
  <main>
    <AuthLayout>
      <div class="mx-auto">
        <form @submit="submitForm">
          <div>
            <InputLabel for="email" value="Email" />

            <TextInput
              id="email"
              type="email"
              class="mt-1 block w-full"
              v-model="email"
              required
              autofocus
              autocomplete="username"
            />

            <!-- <InputError class="mt-2" :message="form.errors.email" /> -->
          </div>

          <div class="mt-4">
            <InputLabel for="password" value="Password" />

            <TextInput
              id="password"
              type="password"
              class="mt-1 block w-full"
              v-model="password"
              required
              autocomplete="current-password"
            />

            <!-- <InputError class="mt-2" :message="form.errors.password" /> -->
          </div>

          <div class="mt-4 flex items-center justify-end">
            <router-link :to="{ name: 'register' }">Register</router-link>

            <PrimaryButton
              class="ms-4"
              :class="{ 'opacity-25': processing }"
              :disabled="processing"
            >
              Log in
            </PrimaryButton>
          </div>
        </form>
      </div>
    </AuthLayout>
  </main>
</template>
