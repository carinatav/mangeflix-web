# 🎬 MangeFlix — Frontend Web (Vue.js)

Interface web responsiva do MangeFlix: cadastro, login, catálogo e lista de favoritos, consumindo a API Django REST.

- Vue 3 + Vite + Vue Router + Axios
- Componentes: `Navbar`, `FilmeCard`, `PosterImagem`, `AlertaMensagem`
- Telas: `LoginView`, `CadastroView`, `FilmesView`, `FavoritosView`
- Testes unitários (Vitest) e **end-to-end (Playwright)** em desktop e iPhone

## ▶️ Como rodar

> Pré-requisito: o [backend](../backend) rodando em `http://localhost:8000`.

```bash
npm install
npm run dev
```

Abra **http://localhost:5173**.

📱 **No iPhone (mesma rede Wi-Fi):** o `npm run dev` mostra um endereço `Network: http://192.168.x.x:5173` — abra no Safari. A API é encontrada automaticamente no mesmo IP, porta 8000.

Para apontar para outra API, crie um `.env` com `VITE_API_URL=http://host:8000/api`.

## 🧪 Testes

```bash
npm run test:unit                    # Vitest
npx playwright install chromium      # 1ª vez
npm run test:e2e                     # Playwright (API simulada, não precisa do backend)
```

## ✅ Requisitos atendidos
- Login (usuário **ou** e-mail), validação, mensagem de credenciais inválidas, link para cadastro
- Cadastro com nome, usuário, e-mail, senha e confirmação, validação e mensagens de sucesso/erro
- Catálogo em cards (título, sinopse, gênero, ano, pôster, nota, duração), busca e botão de favoritar
- Diferenciação visual de favoritos (borda vermelha, selo “❤️ Favorito”, botão contornado)
- Favoritos do usuário com remoção e mensagem quando a lista está vazia
- Menu com Catálogo, Meus favoritos e Sair (menu hambúrguer no celular)
- Rotas protegidas: sem login → `/login`; token JWT renovado automaticamente

## 🗂️ Estrutura

```
src/
  components/   Navbar.vue, FilmeCard.vue, PosterImagem.vue, AlertaMensagem.vue
  views/        LoginView.vue, CadastroView.vue, FilmesView.vue, FavoritosView.vue
  router/       rotas + guarda de autenticação
  services/     api.js (Axios, interceptors JWT, serviços)
  stores/       auth.js (sessão)
  assets/       style.css (cores, fontes e componentes padronizados)
tests/unit, tests/e2e
.github/workflows/ci.yml
```

## 🌿 Branches
- `master` → produção · `dev` → desenvolvimento
