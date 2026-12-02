<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { auth } from '../stores/auth'

const router = useRouter()
const menuAberto = ref(false)

function sair() {
  auth.sair()
  menuAberto.value = false
  router.push({ name: 'login' })
}
</script>

<template>
  <header class="navbar">
    <RouterLink to="/filmes" class="logo" @click="menuAberto = false">MANGE<span>FLIX</span></RouterLink>

    <button
      class="hamburguer"
      :aria-expanded="menuAberto"
      aria-label="Abrir menu"
      data-testid="botao-menu"
      @click="menuAberto = !menuAberto"
    >☰</button>

    <nav :class="{ aberto: menuAberto }" @click="menuAberto = false">
      <RouterLink to="/filmes" data-testid="link-catalogo">🎬 Catálogo</RouterLink>
      <RouterLink to="/favoritos" data-testid="link-favoritos">❤️ Meus favoritos</RouterLink>
      <span class="ola" v-if="auth.usuario">Olá, {{ auth.usuario.nome || auth.usuario.username }}</span>
      <button class="btn btn-secundario" data-testid="botao-sair" @click.stop="sair">Sair</button>
    </nav>
  </header>
</template>

<style scoped>
.navbar {
  position: sticky; top: 0; z-index: 10;
  display: flex; align-items: center; justify-content: space-between;
  padding: 0.8rem clamp(1rem, 4vw, 3rem);
  background: rgba(11, 11, 15, 0.92); backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--borda);
}
.logo { font-weight: 900; font-size: 1.5rem; letter-spacing: 1px; color: var(--texto); text-decoration: none; }
.logo span { color: var(--primaria); }
nav { display: flex; align-items: center; gap: 1.25rem; }
nav a { color: var(--texto-suave); text-decoration: none; font-weight: 600; }
nav a.router-link-active, nav a:hover { color: var(--texto); }
.ola { color: var(--texto-suave); font-size: 0.9rem; }
.hamburguer { display: none; background: none; border: 0; color: var(--texto); font-size: 1.6rem; cursor: pointer; }

@media (max-width: 720px) {
  .hamburguer { display: block; }
  nav {
    display: none; position: absolute; top: 100%; left: 0; right: 0;
    flex-direction: column; align-items: stretch; gap: 0;
    background: var(--superficie); border-bottom: 1px solid var(--borda);
  }
  nav.aberto { display: flex; }
  nav a, nav .ola, nav .btn { padding: 1rem 1.5rem; border-radius: 0; text-align: left; }
  nav a { border-bottom: 1px solid var(--borda); }
}
</style>
