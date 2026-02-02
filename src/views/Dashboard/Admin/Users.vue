<script setup>
import DashboardLayout from '@/Layouts/DashboardLayout.vue';
import Table from '@/components/Shared/Table.vue';
import { ref } from 'vue';
import { useMyFetch } from '@/composables/useMyFetch';


const employees = ref(null)
const open = ref(false)
const headers = [
    { label: 'Name', key: 'name' },
    { label: 'Email', key: 'email' },
    { label: 'Role', key: 'role' },
    { label: 'Action', key: 'action' },
]

const listEmployees = async () => {
    const { data, error } = await useMyFetch('/employees', {
    method: 'GET',
  }).json()
  employees.value = data.value.data
}

const toggle = () => {
  open.value = !open.value
}

const handleDelete = () => {
  open.value = false
}


listEmployees()

</script>

<template>
    <DashboardLayout>
        <div class="flex" style="width: 100%;">
            <main>
                <div>Users</div>
                <div class="marketer-table-component pt-4">
                    <Table :headers="headers" :table_content="employees">
                        <template #column-action="{ row }">
                          <button
                            @click="handleDelete"
                            class="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg"
                            >
                            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <polyline points="3 6 5 6 21 6" />
                            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                            <path d="M10 11v6" />
                            <path d="M14 11v6" />
                            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                            </svg>
                            </button>
                        </template>
                    </Table>
                </div>
            </main>
        </div>
    </DashboardLayout>
</template>