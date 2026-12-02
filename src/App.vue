<script setup>
import { useRoute } from 'vue-router'
import Navbar from './components/Navbar.vue'
import { auth } from './stores/auth'

const rota = useRoute()
</script>

<template>
  <Navbar v-if="auth.logado && !rota.meta.publica" />
  <main :class="{ 'com-menu': auth.logado && !rota.meta.publica }">
    <RouterView />
  </main>
</template>
