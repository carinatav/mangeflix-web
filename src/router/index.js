import { createRouter, createWebHistory } from 'vue-router'
import { auth } from '../stores/auth'
import LoginView from '../views/LoginView.vue'
import CadastroView from '../views/CadastroView.vue'
import FilmesView from '../views/FilmesView.vue'
import FavoritosView from '../views/FavoritosView.vue'

const routes = [
  { path: '/', redirect: '/filmes' },
  { path: '/login', name: 'login', component: LoginView, meta: { publica: true } },
  { path: '/cadastro', name: 'cadastro', component: CadastroView, meta: { publica: true } },
  { path: '/filmes', name: 'filmes', component: FilmesView },
  { path: '/favoritos', name: 'favoritos', component: FavoritosView },
  { path: '/:pathMatch(.*)*', redirect: '/filmes' },
]

const router = createRouter({ history: createWebHistory(), routes })

// Protege as telas internas: sem login → volta para /login
router.beforeEach((destino) => {
  if (!destino.meta.publica && !auth.logado) return { name: 'login' }
  if (destino.meta.publica && auth.logado) return { name: 'filmes' }
})

export default router
