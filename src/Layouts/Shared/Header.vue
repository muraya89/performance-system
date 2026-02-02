<script setup>
// fetch user details
const user = JSON.parse(localStorage.getItem('user')
)
</script>

<template>
<div :class="[`z-100 w-100 text-right`, scrolled ? 'bg-black/20 backdrop-blur-xs': 'bg-transparent'] " style="width: 100%;">
    <span class="" style="">{{ user.name }}</span>
    <button>Logout</button>
</div>

</template>