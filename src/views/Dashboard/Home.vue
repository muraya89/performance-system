<script setup>
import DashboardLayout from '@/Layouts/DashboardLayout.vue';
import ClockInClockOut from './components/ClockInClockOut.vue';



</script>

<template>
    <DashboardLayout>
        <div class="flex" style="width: 100%;">
            <main>
                <ClockInClockOut/>
            </main>
        </div>
    </DashboardLayout>
</template>