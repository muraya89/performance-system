<script setup>
import { useAuth } from '@/composables/useAuth'
import { onMounted, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import Header from './Shared/Header.vue'


const { isLoggedIn } = useAuth()
const router = useRouter()
const route = useRoute()
const role = localStorage.getItem('user_role')



onMounted(() => {
  if (!isLoggedIn.value) {
    router.replace('/') // redirect if already logged in
  }
})

</script>

<template>
<div class="">
        <div class="flex" style="width: 100%;">
            <nav class="max-w-[200px] min-w-[100px] flex flex-col gap-3" style="margin-top: 30px;">
                <!-- Navigation Links -->
                <div  class="hidden space-x-8 sm:-my-px sm:ms-10 sm:flex cursor-pointer" v-if="role=='employee'" >
                    <router-link  :to="{ name: 'home' }" :class="['p-3 rounded-r-xl w-100',{'bg-red-700 text-white':route.path == '/home'}]">  Dashboard  </router-link>
                </div>
                <div  class="hidden space-x-8 sm:-my-px sm:ms-10 sm:flex cursor-pointer" v-if="role=='employee'" >
                    <router-link  :to="{ name: 'tasks' }" :class="['p-3 rounded-r-xl w-100',{'bg-red-700 text-white':route.path == '/tasks'}]">  Tasks  </router-link>
                </div>
                <div  class="hidden space-x-8 sm:-my-px sm:ms-10 sm:flex cursor-pointer"  v-if="role=='admin'">
                    <router-link  :to="{ name: 'admin-home' }" :class="['p-3 rounded-r-xl w-100',{'bg-red-700 text-white':route.path == '/admin/home'}]">  Dashboard  </router-link>
                </div>
                <div  class="hidden space-x-8 sm:-my-px sm:ms-10 sm:flex cursor-pointer"  v-if="role=='admin'">
                    <router-link  :to="{ name: 'admin-tasks' }" :class="['p-3 rounded-r-xl w-100',{'bg-red-700 text-white':route.path == '/admin/tasks'}]">  Tasks  </router-link>
                </div>
                <div  class="hidden space-x-8 sm:-my-px sm:ms-10 sm:flex cursor-pointer"  v-if="role=='admin'">
                    <router-link  :to="{ name: 'admin-users' }" :class="['p-3 rounded-r-xl w-100',{'bg-red-700 text-white':route.path == '/admin/users'}]">  Users  </router-link>
                </div>
            </nav>
            <div style="width: 100%;" class="pl-4">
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