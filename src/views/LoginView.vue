<script setup>
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AlertaMensagem from '../components/AlertaMensagem.vue'
import { authService, mensagemDeErro } from '../services/api'
import { auth } from '../stores/auth'

const router = useRouter()
const rota = useRoute()
const form = reactive({ username: '', password: '' })
const erros = reactive({ username: '', password: '' })
const mensagem = ref(rota.query.cadastrado ? 'Conta criada! Faça login para continuar.' : '')
const tipoMensagem = ref(rota.query.cadastrado ? 'sucesso' : 'erro')
const carregando = ref(false)

function validar() {
  erros.username = form.username.trim() ? '' : 'Informe seu usuário ou e-mail.'
  erros.password = form.password ? '' : 'Informe sua senha.'
  return !erros.username && !erros.password
}

async function entrar() {
  mensagem.value = ''
  if (!validar()) return
  carregando.value = true
  try {
    const sessao = await authService.login(form.username.trim(), form.password)
    auth.salvar(sessao)
    router.push({ name: 'filmes' })
  } catch (erro) {
    tipoMensagem.value = 'erro'
    mensagem.value = mensagemDeErro(erro, 'Usuário ou senha inválidos.')
  } finally {
    carregando.value = false
  }
}
</script>

<template>
  <section class="tela-auth">
    <form class="caixa-auth" novalidate @submit.prevent="entrar">
      <h1 class="logo-grande">MANGE<span>FLIX</span></h1>
      <h2>Entrar</h2>

      <AlertaMensagem :tipo="tipoMensagem" :texto="mensagem" />

      <label class="campo">
        <span>Usuário ou e-mail</span>
        <input v-model="form.username" type="text" autocomplete="username" autocapitalize="none"
               placeholder="seu.usuario ou voce@email.com" data-testid="input-usuario" :class="{ invalido: erros.username }" />
        <small v-if="erros.username" class="erro-campo">{{ erros.username }}</small>
      </label>

      <label class="campo">
        <span>Senha</span>
        <input v-model="form.password" type="password" autocomplete="current-password"
               placeholder="••••••••" data-testid="input-senha" :class="{ invalido: erros.password }" />
        <small v-if="erros.password" class="erro-campo">{{ erros.password }}</small>
      </label>

      <button class="btn btn-primario btn-grande" type="submit" :disabled="carregando" data-testid="botao-entrar">
        {{ carregando ? 'Entrando...' : 'Entrar' }}
      </button>

      <p class="rodape-auth">
        Novo por aqui? <RouterLink to="/cadastro" data-testid="link-cadastro">Crie sua conta</RouterLink>
      </p>
    </form>
  </section>
</template>
