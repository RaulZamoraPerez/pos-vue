<script setup>
import AdminNav from '@/components/AdminNav.vue'
</script>

<template>
  <div>
    <AdminNav />

    <div class="pt-32 container mx-auto lg:min-h-screen">
      <RouterView />
    </div>
  </div>
</template>
