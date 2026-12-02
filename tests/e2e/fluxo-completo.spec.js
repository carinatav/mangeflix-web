import { expect, test } from '@playwright/test'

/** Simula a API Django em memória para testar o fluxo de ponta a ponta. */
async function simularApi(page) {
  const estado = {
    usuarios: [{ username: 'ana', email: 'ana@x.com', password: 'Senha#123', nome: 'Ana' }],
    favoritos: [],
    proximoId: 1,
  }
  const filmes = Array.from({ length: 10 }, (_, i) => ({
    id: i + 1, titulo: `Filme ${i + 1}`, sinopse: 'Sinopse', genero: 'Ação',
    ano_lancamento: 2000 + i, duracao: '2h', nota: '4.5', imagem: '',
  }))
  const json = (route, status, body) =>
    route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) })

  await page.route('**/api/**', async (route) => {
    const req = route.request()
    const url = new URL(req.url())
    const caminho = url.pathname.replace(/^.*\/api/, '')
    const corpo = req.postDataJSON?.() ?? {}

    if (caminho === '/login/' && req.method() === 'POST') {
      const u = estado.usuarios.find((x) => (x.username === corpo.username || x.email === corpo.username) && x.password === corpo.password)
      return u
        ? json(route, 200, { access: 'tok', refresh: 'ref', usuario: { username: u.username, nome: u.nome } })
        : json(route, 401, { detail: 'Usuário ou senha inválidos.' })
    }
    if (caminho === '/cadastro/' && req.method() === 'POST') {
      estado.usuarios.push({ ...corpo })
      return json(route, 201, { mensagem: 'ok' })
    }
    if (caminho === '/filmes/') {
      return json(route, 200, filmes.map((f) => ({
        ...f, favorito_id: estado.favoritos.find((fav) => fav.filme.id === f.id)?.id ?? null,
      })))
    }
    if (caminho === '/favoritos/' && req.method() === 'GET') return json(route, 200, estado.favoritos)
    if (caminho === '/favoritos/' && req.method() === 'POST') {
      const fav = { id: estado.proximoId++, filme: filmes.find((f) => f.id === corpo.filme_id), data_favoritado: new Date().toISOString() }
      estado.favoritos.push(fav)
      return json(route, 201, fav)
    }
    const remover = caminho.match(/^\/favoritos\/(\d+)\/$/)
    if (remover && req.method() === 'DELETE') {
      estado.favoritos = estado.favoritos.filter((f) => f.id !== Number(remover[1]))
      return route.fulfill({ status: 204 })
    }
    return json(route, 404, { detail: 'não encontrado' })
  })
}

test.beforeEach(async ({ page }) => simularApi(page))

async function abrirMenuSeMobile(page) {
  const menu = page.getByTestId('botao-menu')
  if (await menu.isVisible()) await menu.click()
}

test('rota protegida redireciona para o login', async ({ page }) => {
  await page.goto('/favoritos')
  await expect(page).toHaveURL(/\/login$/)
})

test('valida campos vazios e credenciais inválidas no login', async ({ page }) => {
  await page.goto('/login')
  await page.getByTestId('botao-entrar').click()
  await expect(page.getByText('Informe seu usuário ou e-mail.')).toBeVisible()

  await page.getByTestId('input-usuario').fill('ana')
  await page.getByTestId('input-senha').fill('errada')
  await page.getByTestId('botao-entrar').click()
  await expect(page.getByTestId('alerta')).toHaveText('Usuário ou senha inválidos.')
})

test('cadastro valida confirmação de senha e cria conta', async ({ page }) => {
  await page.goto('/cadastro')
  await page.getByTestId('input-nome').fill('Bruno')
  await page.getByTestId('input-username').fill('bruno')
  await page.getByTestId('input-email').fill('bruno@x.com')
  await page.getByTestId('input-senha').fill('Senha#123')
  await page.getByTestId('input-senha2').fill('outra')
  await page.getByTestId('botao-cadastrar').click()
  await expect(page.getByText('As senhas não conferem.')).toBeVisible()

  await page.getByTestId('input-senha2').fill('Senha#123')
  await page.getByTestId('botao-cadastrar').click()
  await expect(page.getByTestId('alerta')).toContainText('Cadastro realizado com sucesso')
  await expect(page).toHaveURL(/\/login\?cadastrado=1/)

  await page.getByTestId('input-usuario').fill('bruno')
  await page.getByTestId('input-senha').fill('Senha#123')
  await page.getByTestId('botao-entrar').click()
  await expect(page).toHaveURL(/\/filmes$/)
})

test('login → favoritar → ver favoritos → remover → logout', async ({ page }) => {
  await page.goto('/login')
  await page.getByTestId('input-usuario').fill('ana')
  await page.getByTestId('input-senha').fill('Senha#123')
  await page.getByTestId('botao-entrar').click()

  await expect(page).toHaveURL(/\/filmes$/)
  await expect(page.getByTestId('filme-card')).toHaveCount(10)

  const primeiro = page.getByTestId('filme-card').first()
  await primeiro.getByTestId('botao-favorito').click()
  await expect(primeiro).toHaveClass(/favoritado/)

  await abrirMenuSeMobile(page)
  await page.getByTestId('link-favoritos').click()
  await expect(page.getByTestId('item-favorito')).toHaveCount(1)

  await page.getByTestId('botao-remover').click()
  await expect(page.getByTestId('sem-favoritos')).toBeVisible()

  await abrirMenuSeMobile(page)
  await page.getByTestId('botao-sair').click()
  await expect(page).toHaveURL(/\/login$/)
})
