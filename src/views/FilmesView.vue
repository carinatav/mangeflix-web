<script setup>
import { computed, onMounted, ref } from 'vue'
import AlertaMensagem from '../components/AlertaMensagem.vue'
import FilmeCard from '../components/FilmeCard.vue'
import { favoritosService, filmesService, mensagemDeErro } from '../services/api'

const filmes = ref([])
const busca = ref('')
const carregando = ref(true)
const processandoId = ref(null)
const aviso = ref({ tipo: 'erro', texto: '' })

const filmesFiltrados = computed(() => {
  const termo = busca.value.trim().toLowerCase()
  if (!termo) return filmes.value
  return filmes.value.filter((f) => `${f.titulo} ${f.genero}`.toLowerCase().includes(termo))
})

function avisar(tipo, texto) {
  aviso.value = { tipo, texto }
  clearTimeout(avisar.timer)
  avisar.timer = setTimeout(() => (aviso.value = { tipo, texto: '' }), 3000)
}

async function carregar() {
  carregando.value = true
  try {
    filmes.value = await filmesService.listar()
  } catch (erro) {
    aviso.value = { tipo: 'erro', texto: mensagemDeErro(erro, 'Não foi possível carregar os filmes.') }
  } finally {
    carregando.value = false
  }
}

async function alternarFavorito(filme) {
  processandoId.value = filme.id
  try {
    if (filme.favorito_id) {
      await favoritosService.remover(filme.favorito_id)
      filme.favorito_id = null
      avisar('info', `"${filme.titulo}" removido dos favoritos.`)
    } else {
      const favorito = await favoritosService.adicionar(filme.id)
      filme.favorito_id = favorito.id
      avisar('sucesso', `"${filme.titulo}" adicionado aos favoritos!`)
    }
  } catch (erro) {
    avisar('erro', mensagemDeErro(erro))
  } finally {
    processandoId.value = null
  }
}

onMounted(carregar)
</script>

<template>
  <section class="pagina">
    <div class="cabecalho-pagina">
      <div>
        <h1>Catálogo de filmes</h1>
        <p class="subtitulo">{{ filmes.length }} filmes disponíveis</p>
      </div>
      <input v-model="busca" class="busca" type="search" placeholder="🔍 Buscar por título ou gênero" data-testid="input-busca" />
    </div>

    <div class="aviso-flutuante"><AlertaMensagem :tipo="aviso.tipo" :texto="aviso.texto" /></div>

    <div v-if="carregando" class="grade">
      <div v-for="n in 8" :key="n" class="esqueleto" />
    </div>

    <p v-else-if="!filmesFiltrados.length && filmes.length" class="vazio">Nenhum filme encontrado para "{{ busca }}".</p>

    <div v-else class="grade">
      <FilmeCard
        v-for="filme in filmesFiltrados"
        :key="filme.id"
        :filme="filme"
        :carregando="processandoId === filme.id"
        @alternar-favorito="alternarFavorito"
      />
    </div>
  </section>
</template>
