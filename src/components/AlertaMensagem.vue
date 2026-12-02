<script setup>
defineProps({
  tipo: { type: String, default: 'erro' }, // 'erro' | 'sucesso' | 'info'
  texto: { type: String, default: '' },
})
</script>

<template>
  <transition name="fade">
    <div v-if="texto" class="alerta" :class="tipo" role="alert" data-testid="alerta">
      {{ texto }}
    </div>
  </transition>
</template>

<style scoped>
.alerta { padding: 0.8rem 1rem; border-radius: var(--raio); font-weight: 600; font-size: 0.95rem; }
.erro { background: rgba(229, 9, 20, 0.15); color: #ff8a8f; border: 1px solid rgba(229, 9, 20, 0.5); }
.sucesso { background: rgba(46, 204, 113, 0.15); color: #7ee2a8; border: 1px solid rgba(46, 204, 113, 0.5); }
.info { background: rgba(255, 255, 255, 0.06); color: var(--texto-suave); border: 1px solid var(--borda); }
.fade-enter-active, .fade-leave-active { transition: opacity 0.25s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
