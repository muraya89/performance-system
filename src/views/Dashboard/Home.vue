<script setup>
import DashboardLayout from '@/Layouts/DashboardLayout.vue';
import { ref } from 'vue';
import { useRoute } from 'vue-router'
import ClockInClockOut from './components/ClockInClockOut.vue';
import Header from '@/Layouts/Shared/Header.vue';


const route = useRoute()
const showingNavigationDropdown = ref(false);

</script>

<template>
    <DashboardLayout>
        <div class="flex" style="width: 100%;">
            <nav class="max-w-7xl min-w-[250px]">
                <!-- Navigation Links -->
                <div  class="hidden space-x-8 sm:-my-px sm:ms-10 sm:flex"  >
                    <router-link  :to="{ name: 'home' }" :active="route.path == '/home'" >  Dashboard  </router-link>
                </div>
            </nav>
            <main>
                <ClockInClockOut/>
            </main>
        </div>
    </DashboardLayout>
</template>