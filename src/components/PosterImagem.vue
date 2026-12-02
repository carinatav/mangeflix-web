<script setup>
import { ref } from 'vue'

defineProps({ src: String, titulo: String })
const falhou = ref(false)
</script>

<template>
  <div class="poster">
    <img v-if="src && !falhou" :src="src" :alt="`Pôster de ${titulo}`" loading="lazy" @error="falhou = true" />
    <div v-else class="sem-imagem">🎬<span>{{ titulo }}</span></div>
  </div>
</template>

<style scoped>
.poster { aspect-ratio: 2 / 3; background: #1c1c24; overflow: hidden; }
img { width: 100%; height: 100%; object-fit: cover; display: block; }
.sem-imagem {
  height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: 0.5rem; font-size: 2.5rem; text-align: center; padding: 1rem;
  background: linear-gradient(160deg, #2a0a0c, #121218);
}
.sem-imagem span { font-size: 1rem; font-weight: 700; }
</style>
