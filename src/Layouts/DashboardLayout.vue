<script setup>
import { useAuth } from '@/composables/useAuth'
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import Header from './Shared/Header.vue'


const { isLoggedIn } = useAuth()
const router = useRouter()


onMounted(() => {
  if (!isLoggedIn.value) {
    router.replace('/') // redirect if already logged in
  }
})

</script>

<template>
<div class="">
    <Header>
        <div class="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <slot name="header" />
        </div>
    </Header>
    <main>
        <slot />
    </main>
</div>
</template>