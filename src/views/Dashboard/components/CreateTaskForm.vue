<script setup>
import { ref, watch } from 'vue'

const taskName = ref('')
const assignedTo = ref('')
const deadline = ref('')
const description = ref('')
const id = ref('')

const emit = defineEmits(['task-created'])
const props = defineProps({
    employees: {
        type: Array,
        default: []
    },
    task: {
        type: Object,
        default: null
    }
})

function submitTask() {
  if (!taskName.value || !assignedTo.value || !deadline.value) {
    alert('Please fill all required fields!')
    return
  }

  const newTask = {
    title: taskName.value,
    assigned_to: assignedTo.value.id,
    deadline: deadline.value,
    description: description.value,
  }

    // emit to parent to handle adding the task
  !props.task.id ? emit('task-created', newTask):newTask.
    id= id.value, emit('task-updated', newTask)
  

  // reset form
  taskName.value = ''
  assignedTo.value = ''
  deadline.value = ''
  description.value = ''
}

watch(() => props.task, (newTask, oldTask) => {
    console.log(newTask.id)
    if(newTask.id){
    taskName.value = newTask.title
    assignedTo.value = props.employees.find(item=> item.id === newTask.assigned_to)
    deadline.value = newTask.deadline
    description.value = newTask.description
    id.value = newTask.id}
},
  { deep: true, immediate: true })

</script>

<template>
  <form @submit.prevent="submitTask" class="space-y-4">
    <div>
      <label class="block text-gray-700 font-medium mb-1">Task Name *</label>
      <input v-model="taskName" type="text" placeholder="Enter task name"
             class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-300 focus:outline-none" />
    </div>

    <div>
      <label class="block text-gray-700 font-medium mb-1">Assigned To *</label>
      <select v-model="assignedTo"
              class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-300 focus:outline-none">
        <option value="" disabled selected>Select a user</option>
        <option v-for="user in employees" :key="user" :value="user">{{ user.name }}</option>
      </select>
    </div>

    <div>
      <label class="block text-gray-700 font-medium mb-1">Deadline *</label>
      <input v-model="deadline" type="date"
             class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-300 focus:outline-none" />
    </div>

    <div>
      <label class="block text-gray-700 font-medium mb-1">id</label>
      <textarea v-model="description" placeholder="Optional details"
                class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-300 focus:outline-none resize-none" rows="3"></textarea>
    </div>

    <button type="submit" class="w-full bg-blue-400 hover:bg-blue-500 text-white font-semibold py-2 rounded-lg transition-colors">
      {{ !task.id ? 'Create Task': 'Update Task' }}
    </button>
  </form>
</template>
