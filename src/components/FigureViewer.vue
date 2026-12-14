<script setup>
import { ref } from 'vue'
import { Maximize2, X } from 'lucide-vue-next'
defineProps({ src: { type: String, required: true }, alt: { type: String, required: true } })
const viewer = ref(null)
</script>

<template>
  <button class="expand-figure" :aria-label="'Enlarge image. ' + alt" @click="viewer.showModal()">
    <slot />
    <span class="expand-icon"><Maximize2 /></span>
  </button>
  <dialog ref="viewer" :aria-label="alt" @click.self="viewer.close()">
    <div class="viewer-inner">
      <button class="close" autofocus aria-label="Close enlarged image" @click="viewer.close()"><X /></button>
      <img :src="src" :alt="alt" loading="lazy" />
      <p>{{ alt }}</p>
    </div>
  </dialog>
</template>
