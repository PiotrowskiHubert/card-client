<script setup lang="ts"></script>

<template>
  <UApp>
    <UHeader title="Card">
      <template #right>
        <UButton color="neutral" varian="ghost">Settings</UButton>
      </template>
    </UHeader>

    <UMain>
      <div class="mx-auto max-w-6xl p-6">
        <RouterView />
      </div>
    </UMain>

    <UFooter>
      <template #left>
        <p class="text-muted text-sm">© {{ new Date().getFullYear() }}</p>
      </template>

      <template #right>
        <UButton color="neutral" varian="ghost">Contact</UButton>
      </template>
    </UFooter>
  </UApp>
</template>

<style scoped>

</style>
