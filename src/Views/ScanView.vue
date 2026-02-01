<script setup lang="ts">
import { ref } from 'vue'
import CameraPreview from '@/components/camera/CameraPreview.vue'

const uiError = ref<string | null>(null)
</script>

<template>
  <div class="space-y-6">
    <CameraPreview
      :autostart="true"
      facingMode="environment"
      @error="msg => uiError = msg"
    />
  </div>
</template>

<style scoped>

</style>
