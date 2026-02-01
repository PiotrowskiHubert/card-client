<script setup lang="ts"></script>

<template>
  <main>
    <h1>Home</h1>
    <p>It's HomeView</p>
    <div class="p-6 text-2xl font-bold">Tailwind + SCSS works</div>
    <div class="p-6 flex gap-4">
      <UButton>Domyślny</UButton>
      <UButton color="primary" variant="solid">Primary</UButton>
      <UButton color="error" variant="outline">Error</UButton>
    </div>
  </main>
</template>

<style scoped>

</style>
