<script setup>
import { useMyFetch } from '@/composables/useMyFetch'

// fetch user details
const user = JSON.parse(localStorage.getItem('user'))

const logout = () => {
    const { data, error } = useMyFetch('/logout', { method: 'POST' }, false)

    if (!error.value) {
        // Remove token from localStorage
        localStorage.removeItem('auth_token')
        localStorage.removeItem('user')
        localStorage.removeItem('user_role')

        // Optionally redirect to login page
        window.location.href = '/' // or use router.push('/login')
    } else {
        console.error('Logout failed:', error.value.message)
    }
}
</script>

<template>
<div :class="[`z-100 w-100 text-right py-2 px-20`, scrolled ? 'bg-black/20 backdrop-blur-xs': 'bg-transparent'] " style="width: 100%;" v-if="user">
    <span class="text-red-700" style="margin-right: 30px;">{{ user?.name }}</span>
    <button class="cursor-pointer" @click="logout">Logout</button>
</div>

</template>