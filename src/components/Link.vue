<script setup>
import { RouterLink } from 'vue-router'


defineProps({
  to: {
    type: String,
    required: true
  }
})
</script>

<template>
  <RouterLink class="rounded bg-green-400 hover:bg-green-600 font-bold text-white py-2 px-10" :to="{ name: to }">

    <slot></slot>

  </RouterLink>

</template>
