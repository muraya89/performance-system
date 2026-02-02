<script setup>
import DashboardLayout from '@/Layouts/DashboardLayout.vue';
import Table from '@/components/Shared/Table.vue';
import { onMounted, ref } from 'vue';
import CreateTaskForm from './components/CreateTaskForm.vue';
import { useMyFetch } from '@/composables/useMyFetch';

const showDialog = ref(false)
const employees = ref()
const tasks = ref()
const task = ref()
const headers = ref([
    { label: 'Title', key: 'title' },
    { label: 'Description', key: 'description' },
    { label: 'Status', key: 'status' },
    { label: 'Deadline', key: 'deadline' },
    { label: 'Action', key: 'action' },
])

function openDialog(row) {
    showDialog.value = true
    task.value = row
}

function closeDialog() {
  showDialog.value = false
}

const listEmployees = async () => {
    const { data, error } = await useMyFetch('/employees', {
    method: 'GET',
  }).json()
  employees.value = data.value.data   
}

const listTasks = async () => {
    const { data, error } = await useMyFetch('/tasks', {
        method: 'GET'
    }).json()
    tasks.value = data.value.data
}

const submitTask = async (values) => {
    const { data, error } = await useMyFetch('/tasks', {
        method: "POST",
        body: JSON.stringify(values)
    }).json()
    listTasks()
    closeDialog()
}

const updateTask = async (values) => {
    const { data, error } = await useMyFetch(`/tasks/${values.id}`, {
        method: "PUT",
        body: JSON.stringify(values)
    }).json()
    listTasks()
    closeDialog()
}

onMounted(() => {
    listEmployees()
    listTasks()
})
</script>

<template>
    <DashboardLayout>
        <div class="flex flex-col pr-20" style="width: 100%;">
            <span class="text-bold">
                Task Entries
            </span>

            <div class="text-right">
                    <button @click="openDialog" class="bg-blue-400 rounded-lg px-4 text-white cursor-pointer">Add Task</button>
            </div>

            <div class="marketer-table-component pt-4">
                <Table :headers="headers" :table_content="tasks">
                    <template #column-user.name="{ row }">{{ row }}</template>
                    <template #column-action="{ row }">
                        <button class="cursor-pointer" @click="openDialog(row)">update</button>
                    </template>
                </Table>
            </div>

              <!-- Dialog -->
            <div v-if="showDialog" class="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
                <div class="bg-white rounded-lg w-1/2 p-6 relative">
                    <button @click="closeDialog" class="absolute top-3 right-3 text-gray-500 hover:text-gray-800">&times;</button>
                    <h2 class="text-lg font-semibold mb-4">Create Task</h2>
                    <CreateTaskForm @task-created="submitTask" @task-updated="updateTask" :employees="employees" :task="task"/>
                </div>
            </div>
        </div>
    </DashboardLayout>
</template>