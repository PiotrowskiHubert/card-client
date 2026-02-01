<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const props = withDefaults(
  defineProps<{
    autostart?: boolean
    facingMode?: 'environment' | 'user'
  }>(),
  {
    autostart: true,
    facingMode: 'environment',
  },
)

const emit = defineEmits<{
  (e: 'error', message: string): void
  (e: 'started'): void
  (e: 'stopped'): void
}>()

const videoEl = ref<HTMLVideoElement | null>(null)
const streamRef = ref<MediaStream | null>(null)
const needUserGesture = ref(false)
const isStarting = ref(false)

const constraints: MediaStreamConstraints = {
  audio: false,
  video: {
    facingMode: { ideal: props.facingMode },
    width: { ideal: 1280 },
    height: { ideal: 720 },
  },
}

async function start() {
  if (streamRef.value || isStarting.value) return
  if (!window.isSecureContext) return emit('error', 'Camera requires HTTPS or localhost')
  if (!navigator.mediaDevices?.getUserMedia) return emit('error', 'Camera is not supported')

  isStarting.value = true
  try {
    const s = await navigator.mediaDevices.getUserMedia(constraints)
    streamRef.value = s

    if (!videoEl.value) {
      emit("error", "Missing <video> element")
      stop()
      return
    }
    videoEl.value.srcObject = s

    try {
      await videoEl.value.play()
      needUserGesture.value = false
    } catch {
      needUserGesture.value = true
    }

    emit('started')
  } catch (e: unknown) {
    const errorName = e instanceof Error ? e.name : undefined
    emit('error', errorName ? `Camera error: ${errorName}` : 'Camera error')
    stop()
  } finally {
    isStarting.value = false
  }
}

function stop() {
  for (const t of streamRef.value?.getTracks() ?? []) t.stop()
  streamRef.value = null
  if (videoEl.value) {
    videoEl.value.srcObject = null
  }
  emit('stopped')
}

onMounted(() => {
  if (props.autostart) start()
})

onBeforeUnmount(() => stop())
</script>

<template>
  <video
    ref="videoEl"
    autoplay
    muted
    playsinline
    class="w-full aspect-video rounded-lg bg-black object-cover"
  />
</template>

<style scoped></style>
