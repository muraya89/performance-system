<script setup>
import { nextTick, ref } from 'vue'
import { useForm, useField } from 'vee-validate'
import * as yup from 'yup'
import { useMyFetch } from '../../composables/useMyFetch'
import AuthLayout from '../../Layouts/AuthLayout.vue'
import { useRouter } from 'vue-router'
import InputLabel from '../../components/Shared/InputLabel.vue'

const schema = yup.object({
  name: yup.string().required(),
  email: yup.string().email().required(),
  password: yup.string().min(6).required(),
})

const { handleSubmit, errors } = useForm({ validationSchema: schema })
const { value: name } = useField('name')
const { value: email } = useField('email')
const { value: password } = useField('password')
const message = ref('')
const router = useRouter()

const onSubmit = handleSubmit(async (values) => {
  const { data, error } = await useMyFetch('/register', {
    method: 'POST',
    body: JSON.stringify(values),
  }).json()


  if (error.value) {
    message.value = 'Registration failed'
    return
  }

  if (data.value?.token) {
    localStorage.setItem('auth_token', data.value.token)
    localStorage.setItem('user_role', role)
    localStorage.setItem('user', JSON.stringify(data.value.user))
    message.value = 'Registration successful!'
    router.push('/login')
  }
})
</script>

<template>
  <AuthLayout>
    <div class="text-center">PERFORMANCE SYSTEM</div>
    <form @submit.prevent="onSubmit" class="space-y-4 p-4">
      <div style="margin-top: 20px;">
        <InputLabel for="name" value="Name" />
        <input type="text" v-model="name" class="border p-2 rounded w-full" />
        <p class="text-red-500 text-sm">{{ errors.name }}</p>
      </div>

      <div style="margin-top: 20px;">
        <InputLabel for="email" value="Email" />
        <input type="email" v-model="email" class="border p-2 rounded w-full" />
        <p class="text-red-500 text-sm">{{ errors.email }}</p>
      </div>

      <div style="margin-top: 20px;">
        <InputLabel for="password" value="Password" />
        <input type="password" v-model="password" class="border p-2 rounded w-full" />
        <p class="text-red-500 text-sm">{{ errors.password }}</p>
      </div>

      <div class="text-right" style="margin-top: 30px;">
        <button type="submit" class="bg-blue-500 text-white px-4 py-2 rounded">Register</button>
        <router-link  :to="{ name: 'login' }" :class="['p-3 rounded-r-xl w-100']">  Back  </router-link>
      </div>

    </form>
  </AuthLayout>
</template>
