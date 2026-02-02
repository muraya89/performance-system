<script setup>
import Header from './Shared/Header.vue'
import { useAuth } from '@/composables/useAuth'
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'


const { isLoggedIn } = useAuth()
const router = useRouter()

onMounted(() => {
  if (isLoggedIn.value) {
    router.replace('/home') // redirect if already logged in
  }
})
</script>

<template>
  <div class="h-screen container" style="margin: auto;">
    <Header />
    <div class=" p-10 rounded border border-gray-200 max-w-125" style="margin: 200px auto;">
      <slot />
    </div>
  </div>
</template>
