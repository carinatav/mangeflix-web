import axios from 'axios'
import { auth } from '../stores/auth'

const urlPadrao = `${window.location.protocol}//${window.location.hostname}:8000/api`

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || urlPadrao,
  timeout: 15000,
})

// Envia o token JWT em todas as requisições autenticadas
api.interceptors.request.use((config) => {
  if (auth.access) config.headers.Authorization = `Bearer ${auth.access}`
  return config
})

// Token expirado → tenta renovar uma vez com o refresh token; se falhar, desloga
api.interceptors.response.use(
  (resposta) => resposta,
  async (erro) => {
    const original = erro.config
    const expirado = erro.response?.status === 401 && auth.refresh && !original._repetido
    if (expirado && !original.url.includes('token/refresh')) {
      original._repetido = true
      try {
        const { data } = await api.post('/token/refresh/', { refresh: auth.refresh })
        auth.salvar({ access: data.access, refresh: auth.refresh, usuario: auth.usuario })
        return api(original)
      } catch {
        auth.sair()
        window.location.assign('/login')
      }
    }
    return Promise.reject(erro)
  },
)

/** Converte o erro do Axios/DRF em uma mensagem amigável. */
export function mensagemDeErro(erro, padrao = 'Ocorreu um erro. Tente novamente.') {
  if (!erro.response) return 'Não foi possível conectar ao servidor. Verifique se a API está rodando.'
  const dados = erro.response.data
  if (typeof dados === 'string') return padrao
  if (dados?.detail) return dados.detail
  const primeiro = dados && Object.values(dados)[0]
  if (Array.isArray(primeiro)) return primeiro[0]
  return padrao
}

export const authService = {
  login: (username, password) => api.post('/login/', { username, password }).then((r) => r.data),
  cadastrar: (dados) => api.post('/cadastro/', dados).then((r) => r.data),
}

export const filmesService = {
  listar: () => api.get('/filmes/').then((r) => r.data),
  buscar: (id) => api.get(`/filmes/${id}/`).then((r) => r.data),
}

export const favoritosService = {
  listar: () => api.get('/favoritos/').then((r) => r.data),
  adicionar: (filmeId) => api.post('/favoritos/', { filme_id: filmeId }).then((r) => r.data),
  remover: (favoritoId) => api.delete(`/favoritos/${favoritoId}/`),
}
