<script setup>
import Link from './Link.vue';
import Logo from './Logo.vue';
</script>

<template>
  <header class=" px-10 py-5 bg-gray-700 flex justify-between absolute top-0 w-full z-10">
    <div>
      <Logo />
    </div>
    <nav>
      <RouterLink :to="{ name: 'admin-productos' }" class="rounded text-white fond-bold p-2">
        Productos
      </RouterLink>
      <RouterLink :to="{ name: 'admin-ventas' }" class="rounded text-white fond-bold p-2">
        Ventas
      </RouterLink>
      <Link to="shop">
        ir a Tienda
      </Link>


    </nav>
  </header>
</template>
