(() => {
  'use strict';
  const categorias = new Set(['kit', 'mascara', 'descolorante', 'finalizador', 'queratina', 'selamento']);
  const lerCategoria = () => {
    const val = new URLSearchParams(location.search).get('categoria');
    return categorias.has(val) ? val : 'todos';
  };
  const botoes = [...document.querySelectorAll('[data-filter]')];
  const cards = [...document.querySelectorAll('[data-tipo]')];
  const origem = new Map(cards.flatMap(card => [...card.querySelectorAll('a[href]')])
    .map(link => [link, link.getAttribute('href')]));
  const total = document.querySelector('#total');
  const aplicar = (escolhida) => {
    for (const b of botoes) b.setAttribute('aria-pressed', String(b.dataset.filter === escolhida));
    for (const card of cards) {
      card.hidden = escolhida !== 'todos' && card.dataset.tipo !== escolhida;
      for (const link of card.querySelectorAll('a[href]')) {
        const caminho = origem.get(link);
        link.href = escolhida === 'todos' ? caminho : caminho + '?categoria=' + escolhida;
      }
    }
    const num = cards.filter(c => !c.hidden).length;
    if (total) total.textContent = num === 1 ? '1 item' : num + ' itens';
  };
  if (botoes.length) {
    aplicar(lerCategoria());
    for (const botao of botoes) botao.addEventListener('click', () => {
      const escolhida = botao.dataset.filter;
      if (escolhida === lerCategoria()) return;
      const url = new URL(location.href);
      if (categorias.has(escolhida)) url.searchParams.set('categoria', escolhida);
      else url.searchParams.delete('categoria');
      history.pushState(null, '', url);
      aplicar(escolhida);
    });
    addEventListener('popstate', () => aplicar(lerCategoria()));
  }
  const voltar = document.querySelector('[data-voltar-catalogo]');
  const escolhida = lerCategoria();
  if (voltar && categorias.has(escolhida)) voltar.href = '/catalogo/?categoria=' + escolhida;
})();
