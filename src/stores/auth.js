import { reactive } from 'vue'

const CHAVE = 'mangeflix.sessao'

function lerSessao() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE)) || {}
  } catch {
    return {}
  }
}

/** Estado global simples de autenticação (token JWT + dados do usuário). */
export const auth = reactive({
  ...{ access: null, refresh: null, usuario: null },
  ...lerSessao(),

  get logado() {
    return Boolean(this.access)
  },

  salvar({ access, refresh, usuario }) {
    this.access = access
    this.refresh = refresh
    this.usuario = usuario
    try {
      localStorage.setItem(CHAVE, JSON.stringify({ access, refresh, usuario }))
    } catch { /* navegação privada: mantém só em memória */ }
  },

  sair() {
    this.access = null
    this.refresh = null
    this.usuario = null
    try { localStorage.removeItem(CHAVE) } catch { /* ignore */ }
  },
})
