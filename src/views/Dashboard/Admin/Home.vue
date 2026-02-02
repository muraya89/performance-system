<script setup>
import DashboardLayout from '@/Layouts/DashboardLayout.vue';
import Table from '@/components/Shared/Table.vue';
import { ref } from 'vue';
import { useMyFetch } from '@/composables/useMyFetch';


const time_entries = ref(null)
const headers = [
    { label: 'Clock In', key: 'clock_in' },
    { label: 'Clock Out', key: 'clock_out' },
]

const loadTodayUserEntries = async () => {
    const { data, error } = await useMyFetch('/time-entries-all-users/today', {
    method: 'GET',
  }).json()
  time_entries.value = data.value.data
}

loadTodayUserEntries()

</script>

<template>
    <DashboardLayout>
        <div class="flex px-20" style="width: 100%;">
            <main>
                <div>Today's Entries</div>
                <div class="marketer-table-component pt-4">
                    <Table :headers="headers" :table_content="time_entries">
                        <template #column-user.name="{ row }">{{ row }}</template>
                    </Table>
                </div>
            </main>
        </div>
    </DashboardLayout>
</template>