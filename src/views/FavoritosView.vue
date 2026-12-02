<script setup>
import { onMounted, ref } from 'vue'
import AlertaMensagem from '../components/AlertaMensagem.vue'
import PosterImagem from '../components/PosterImagem.vue'
import { favoritosService, mensagemDeErro } from '../services/api'

const favoritos = ref([])
const carregando = ref(true)
const removendoId = ref(null)
const aviso = ref({ tipo: 'erro', texto: '' })

async function carregar() {
  carregando.value = true
  try {
    favoritos.value = await favoritosService.listar()
  } catch (erro) {
    aviso.value = { tipo: 'erro', texto: mensagemDeErro(erro, 'Não foi possível carregar seus favoritos.') }
  } finally {
    carregando.value = false
  }
}

async function remover(favorito) {
  removendoId.value = favorito.id
  try {
    await favoritosService.remover(favorito.id)
    favoritos.value = favoritos.value.filter((f) => f.id !== favorito.id)
    aviso.value = { tipo: 'info', texto: `"${favorito.filme.titulo}" removido dos favoritos.` }
  } catch (erro) {
    aviso.value = { tipo: 'erro', texto: mensagemDeErro(erro) }
  } finally {
    removendoId.value = null
  }
}

onMounted(carregar)
</script>

<template>
  <section class="pagina">
    <div class="cabecalho-pagina">
      <div>
        <h1>Meus favoritos</h1>
        <p class="subtitulo" v-if="!carregando">{{ favoritos.length }} filme(s) na sua lista</p>
      </div>
    </div>

    <AlertaMensagem :tipo="aviso.tipo" :texto="aviso.texto" />

    <div v-if="carregando" class="lista-favoritos">
      <div v-for="n in 3" :key="n" class="esqueleto esqueleto-linha" />
    </div>

    <div v-else-if="!favoritos.length" class="vazio" data-testid="sem-favoritos">
      <p class="emoji">🍿</p>
      <p>Você ainda não tem filmes favoritos.</p>
      <RouterLink to="/filmes" class="btn btn-primario">Explorar catálogo</RouterLink>
    </div>

    <ul v-else class="lista-favoritos">
      <li v-for="favorito in favoritos" :key="favorito.id" class="item-favorito" data-testid="item-favorito">
        <PosterImagem class="mini-poster" :src="favorito.filme.imagem" :titulo="favorito.filme.titulo" />
        <div class="info">
          <h3>{{ favorito.filme.titulo }}</h3>
          <p class="meta">{{ favorito.filme.genero }} • {{ favorito.filme.ano_lancamento }}</p>
          <p class="meta">Favoritado em {{ new Date(favorito.data_favoritado).toLocaleDateString('pt-BR') }}</p>
        </div>
        <button class="btn btn-secundario" :disabled="removendoId === favorito.id" data-testid="botao-remover" @click="remover(favorito)">
          {{ removendoId === favorito.id ? '...' : '🗑️ Remover' }}
        </button>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.lista-favoritos { list-style: none; padding: 0; margin: 1rem 0 0; display: grid; gap: 0.9rem; }
.item-favorito {
  display: grid; grid-template-columns: 80px 1fr auto; align-items: center; gap: 1rem;
  padding: 0.75rem; background: var(--superficie); border-radius: var(--raio-grande);
  border-left: 4px solid var(--primaria);
}
.mini-poster { width: 80px; border-radius: var(--raio); }
.mini-poster :deep(.sem-imagem span) { display: none; }
.info h3 { margin: 0 0 0.3rem; }
.meta { margin: 0; color: var(--texto-suave); font-size: 0.85rem; }
.emoji { font-size: 3rem; margin: 0; }
.esqueleto-linha { height: 130px; }
@media (max-width: 520px) {
  .item-favorito { grid-template-columns: 64px 1fr; }
  .mini-poster { width: 64px; }
  .item-favorito .btn { grid-column: 1 / -1; }
}
</style>
