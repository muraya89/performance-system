<script setup>
import { useMyFetch } from '@/composables/useMyFetch';
import { onMounted, ref } from 'vue';
import Table from '@/components/Shared/Table.vue';

onMounted(() => {
    loadTodayEntry()
loadTimeEntries()
})

const todaysEntry = ref(null)
const time_entries = ref(null)
const headers = [
    { label: 'Clock In', key: 'clock_in' },
    { label: 'Clock Out', key: 'clock_out' },
]

const loadTodayEntry = async () => {
    const { data, error } = await useMyFetch('/time-entries/today', {
    method: 'GET',
  }).json()
  todaysEntry.value = data.value.data
}

const loadTimeEntries = async () => {
    const { data, error } = await useMyFetch('/time-entries', {
    method: 'GET',
  }).json()
  time_entries.value = data.value.data   
}

const clockIn = async () => {
    const { data, error } = await useMyFetch('/clock-in', {
    method: 'POST',
    body: JSON.stringify(),
  }).json()
}

const clockOut = async() => {
    const { data, error } = await useMyFetch('/clock-out', {
    method: 'POST',
    body: JSON.stringify(),
  }).json()
}
</script>

<template>
    <div class="flex p-5 w-100 gap-2">
        <button @click="clockIn" class="bg-blue-400 rounded-lg px-4 text-white cursor-pointer">Clock In</button>
        <button @click="clockOut" class="bg-red-700 rounded-lg px-4 text-white cursor-pointer">Clock Out</button>

    </div>
    <div>
      <p>Clock In: {{ todaysEntry?.clock_in ? new Date(todaysEntry?.clock_in).toLocaleTimeString() : 'Not clocked in' }}</p>
      <p>Clock Out: {{ todaysEntry?.clock_out ? new Date(todaysEntry?.clock_out).toLocaleTimeString() : 'Not clocked out' }}</p>
    </div>
    Time Entries
    <div class="marketer-table-component pt-4">
        
        <Table :headers="headers" :table_content="time_entries">
            <template #column-user.name="{ row }">{{ row }}</template>
        </Table>
    </div>
</template>