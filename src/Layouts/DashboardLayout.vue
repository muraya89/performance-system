<script setup>
import { useAuth } from '@/composables/useAuth'
import { onMounted, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import Header from './Shared/Header.vue'


const { isLoggedIn } = useAuth()
const router = useRouter()
const route = useRoute()
const showingNavigationDropdown = ref(false);


onMounted(() => {
  if (!isLoggedIn.value) {
    router.replace('/') // redirect if already logged in
  }
})

</script>

<template>
<div class="">
        <div class="flex" style="width: 100%;">
            <nav class="max-w-7xl min-w-[250px] flex flex-col gap-3" style="margin-top: 30px;">
                <!-- Navigation Links -->
                <div  class="hidden space-x-8 sm:-my-px sm:ms-10 sm:flex cursor-pointer"  >
                    <router-link  :to="{ name: 'home' }" :active="route.path == '/home'">  Dashboard  </router-link>
                </div>
                <div  class="hidden space-x-8 sm:-my-px sm:ms-10 sm:flex cursor-pointer"  >
                    <router-link  :to="{ name: 'tasks' }" :active="route.path == '/tasks'">  Tasks  </router-link>
                </div>
            </nav>
            <div style="width: 100%;">
                <Header>
                    <div class="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                        <slot name="header" />
                    </div>
                </Header>
                <main>
                    <slot />
                </main>
            </div>
        </div>
</div>
</template>