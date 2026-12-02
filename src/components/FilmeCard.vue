<script setup>
import { computed } from 'vue'
import PosterImagem from './PosterImagem.vue'

const props = defineProps({
  filme: { type: Object, required: true },
  carregando: { type: Boolean, default: false },
})
const emit = defineEmits(['alternar-favorito'])

const favoritado = computed(() => Boolean(props.filme.favorito_id))
</script>

<template>
  <article class="card" :class="{ favoritado }" data-testid="filme-card">
    <div class="capa">
      <PosterImagem :src="filme.imagem" :titulo="filme.titulo" />
      <span v-if="favoritado" class="selo" aria-label="Favorito">❤️ Favorito</span>
      <span class="nota">⭐ {{ Number(filme.nota).toFixed(1) }}</span>
    </div>

    <div class="corpo">
      <h3>{{ filme.titulo }}</h3>
      <p class="meta">
        <span>{{ filme.ano_lancamento }}</span>
        <span v-if="filme.duracao">• {{ filme.duracao }}</span>
      </p>
      <p class="genero">{{ filme.genero }}</p>
      <p class="sinopse">{{ filme.sinopse }}</p>

      <button
        class="btn"
        :class="favoritado ? 'btn-favoritado' : 'btn-primario'"
        :disabled="carregando"
        :aria-pressed="favoritado"
        data-testid="botao-favorito"
        @click="emit('alternar-favorito', filme)"
      >
        <template v-if="carregando">Aguarde...</template>
        <template v-else-if="favoritado">💔 <span class="texto-longo">Remover dos favoritos</span><span class="texto-curto">Remover</span></template>
        <template v-else>❤️ <span class="texto-longo">Adicionar aos favoritos</span><span class="texto-curto">Favoritar</span></template>
      </button>
    </div>
  </article>
</template>

<style scoped>
.card {
  display: flex; flex-direction: column; background: var(--superficie);
  border: 2px solid transparent; border-radius: var(--raio-grande); overflow: hidden;
  transition: transform 0.2s, border-color 0.2s, box-shadow 0.2s;
}
.card:hover { transform: translateY(-4px); box-shadow: 0 12px 30px rgba(0, 0, 0, 0.5); }
.card.favoritado { border-color: var(--primaria); box-shadow: 0 0 0 1px var(--primaria), 0 10px 30px rgba(229, 9, 20, 0.25); }
.capa { position: relative; }
.selo, .nota {
  position: absolute; top: 0.6rem; padding: 0.25rem 0.6rem; border-radius: 999px;
  font-size: 0.8rem; font-weight: 700; background: rgba(0, 0, 0, 0.75);
}
.selo { left: 0.6rem; background: var(--primaria); }
.nota { right: 0.6rem; }
.corpo { display: flex; flex-direction: column; gap: 0.4rem; padding: 1rem; flex: 1; }
h3 { margin: 0; font-size: 1.1rem; }
.meta { margin: 0; color: var(--texto-suave); font-size: 0.85rem; display: flex; gap: 0.3rem; }
.genero { margin: 0; color: var(--primaria-clara); font-size: 0.85rem; font-weight: 600; }
.sinopse {
  margin: 0.2rem 0 0.6rem; color: var(--texto-suave); font-size: 0.9rem; line-height: 1.4;
  display: -webkit-box; -webkit-line-clamp: 4; line-clamp: 4; -webkit-box-orient: vertical; overflow: hidden;
}
.btn { margin-top: auto; width: 100%; }
</style>
