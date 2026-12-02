<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import AlertaMensagem from '../components/AlertaMensagem.vue'
import { authService, mensagemDeErro } from '../services/api'

const router = useRouter()
const form = reactive({ nome: '', username: '', email: '', password: '', password2: '' })
const erros = reactive({})
const mensagem = ref('')
const tipoMensagem = ref('erro')
const carregando = ref(false)

const emailValido = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

function validar() {
  Object.keys(erros).forEach((k) => delete erros[k])
  if (!form.nome.trim()) erros.nome = 'Informe seu nome.'
  if (!form.username.trim()) erros.username = 'Escolha um nome de usuário.'
  if (!form.email.trim()) erros.email = 'Informe seu e-mail.'
  else if (!emailValido(form.email)) erros.email = 'E-mail inválido.'
  if (!form.password) erros.password = 'Crie uma senha.'
  else if (form.password.length < 6) erros.password = 'A senha deve ter pelo menos 6 caracteres.'
  if (form.password2 !== form.password) erros.password2 = 'As senhas não conferem.'
  return Object.keys(erros).length === 0
}

async function cadastrar() {
  mensagem.value = ''
  if (!validar()) return
  carregando.value = true
  try {
    await authService.cadastrar({ ...form, username: form.username.trim(), email: form.email.trim() })
    tipoMensagem.value = 'sucesso'
    mensagem.value = 'Cadastro realizado com sucesso! Redirecionando para o login...'
    setTimeout(() => router.push({ name: 'login', query: { cadastrado: 1 } }), 1200)
  } catch (erro) {
    const dados = erro.response?.data
    if (dados && typeof dados === 'object') {
      for (const [campo, msgs] of Object.entries(dados)) if (Array.isArray(msgs)) erros[campo] = msgs[0]
    }
    tipoMensagem.value = 'erro'
    mensagem.value = mensagemDeErro(erro, 'Não foi possível concluir o cadastro.')
  } finally {
    carregando.value = false
  }
}
</script>

<template>
  <section class="tela-auth">
    <form class="caixa-auth" novalidate @submit.prevent="cadastrar">
      <h1 class="logo-grande">MANGE<span>FLIX</span></h1>
      <h2>Criar conta</h2>

      <AlertaMensagem :tipo="tipoMensagem" :texto="mensagem" />

      <label class="campo">
        <span>Nome</span>
        <input v-model="form.nome" type="text" autocomplete="name" data-testid="input-nome" :class="{ invalido: erros.nome }" />
        <small v-if="erros.nome" class="erro-campo">{{ erros.nome }}</small>
      </label>

      <label class="campo">
        <span>Nome de usuário</span>
        <input v-model="form.username" type="text" autocomplete="username" autocapitalize="none" data-testid="input-username" :class="{ invalido: erros.username }" />
        <small v-if="erros.username" class="erro-campo">{{ erros.username }}</small>
      </label>

      <label class="campo">
        <span>E-mail</span>
        <input v-model="form.email" type="email" autocomplete="email" autocapitalize="none" data-testid="input-email" :class="{ invalido: erros.email }" />
        <small v-if="erros.email" class="erro-campo">{{ erros.email }}</small>
      </label>

      <div class="linha-2">
        <label class="campo">
          <span>Senha</span>
          <input v-model="form.password" type="password" autocomplete="new-password" data-testid="input-senha" :class="{ invalido: erros.password }" />
          <small v-if="erros.password" class="erro-campo">{{ erros.password }}</small>
        </label>
        <label class="campo">
          <span>Confirmar senha</span>
          <input v-model="form.password2" type="password" autocomplete="new-password" data-testid="input-senha2" :class="{ invalido: erros.password2 }" />
          <small v-if="erros.password2" class="erro-campo">{{ erros.password2 }}</small>
        </label>
      </div>

      <button class="btn btn-primario btn-grande" type="submit" :disabled="carregando" data-testid="botao-cadastrar">
        {{ carregando ? 'Cadastrando...' : 'Cadastrar' }}
      </button>

      <p class="rodape-auth">Já tem conta? <RouterLink to="/login">Entrar</RouterLink></p>
    </form>
  </section>
</template>
