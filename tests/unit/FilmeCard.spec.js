import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import FilmeCard from '../../src/components/FilmeCard.vue'

const filme = {
  id: 1, titulo: 'Matrix', sinopse: 'Neo descobre a verdade.', genero: 'Ficção científica',
  ano_lancamento: 1999, duracao: '2h16min', nota: '4.7', imagem: 'http://x/matrix.png', favorito_id: null,
}

describe('FilmeCard', () => {
  it('exibe as informações do filme', () => {
    const card = mount(FilmeCard, { props: { filme } })
    expect(card.text()).toContain('Matrix')
    expect(card.text()).toContain('1999')
    expect(card.text()).toContain('Ficção científica')
    expect(card.find('img').attributes('src')).toBe('http://x/matrix.png')
  })

  it('diferencia visualmente filme favoritado', () => {
    const naoFav = mount(FilmeCard, { props: { filme } })
    const fav = mount(FilmeCard, { props: { filme: { ...filme, favorito_id: 9 } } })
    expect(naoFav.classes()).not.toContain('favoritado')
    expect(fav.classes()).toContain('favoritado')
    expect(fav.find('[data-testid="botao-favorito"]').text()).toContain('Remover')
  })

  it('emite evento ao clicar no botão de favorito', async () => {
    const card = mount(FilmeCard, { props: { filme } })
    await card.find('[data-testid="botao-favorito"]').trigger('click')
    expect(card.emitted('alternar-favorito')[0][0]).toEqual(filme)
  })
})
