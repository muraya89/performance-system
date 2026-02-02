<script setup>
// fetch user details
const user = JSON.parse(localStorage.getItem('user')
)
</script>

<template>
<div :class="[`fixed mb-5 z-100 w-100 text-right`, scrolled ? 'bg-black/20 backdrop-blur-xs': 'bg-transparent'] ">
    <span class="mr-2">{{ user.name }}</span>
    <button>Logout</button>
</div>

</template>