<script setup>
import AuthLayout from '../../Layouts/AuthLayout.vue'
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
     if (data.value.user.role === 'admin') router.push('/admin/home')
    if (data.value.user.role === 'supervisor') router.push('/supervisor-dashboard')
    if (data.value.user.role === 'employee') router.push('/home')

  }
})
</script>

<template>
  <main>
    <AuthLayout>
      <div class="" style="margin: auto">
        <div class="text-center">PERFORMANCE SYSTEM</div>
        <form @submit="submitForm">
          <div>
            <InputLabel for="email" value="Email" />
             <input type="email" v-model="email" class="border p-2 rounded w-full" />
            <p class="text-red-500 text-sm">{{ errors.email }}</p>
          </div>

          <div class="mt-4" style="margin-top: 30px;">
            <InputLabel for="password" value="Password" />
            <input type="password" v-model="password" class="border p-2 rounded w-full" />
            <p class="text-red-500 text-sm">{{ errors.password }}</p>
          </div>

          <div class="mt-4 flex items-center justify-end" style="margin-top: 30px;">
            Not a member?<router-link :to="{ name: 'register' }" style="margin-right: 20px;" class="text-red-700 pl-2">Register</router-link>
            <button type="submit" class="bg-blue-500 text-white px-4 py-2 rounded cursor-pointer">Login</button>
          </div>
        </form>
      </div>
    </AuthLayout>
  </main>
</template>
