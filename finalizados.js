const cards = document.querySelector('.grade');
const projetos = JSON.parse(localStorage.getItem('projetos')) || [];

// cria as três colunas dentro da caixa
const colunas = [];
for (let i = 0; i < 3; i++) {       // repete 3 vezes
  const coluna = document.createElement('div');
  coluna.className = 'coluna';
  cards.append(coluna);
  colunas.push(coluna);
}

let posicao = 0;                    // conta os cards já colocados
projetos.forEach(function (dados) {
  if (dados.status === 'Finalizado') {       // a principal diferença
    const card = document.createElement('article');
    card.className = 'pr-f';

    const etiqueta = document.createElement('span');
    etiqueta.className = 'etiqueta';
    etiqueta.textContent = '✓ Finalizado';

    const nome = document.createElement('h2');
    nome.textContent = dados.nome;

    const descricao = document.createElement('p');
    descricao.textContent = dados.descricao;

    const lixeira = document.createElement('button');
    lixeira.type = 'button';
    lixeira.className = 'lixeira';
    lixeira.setAttribute('aria-label', 'Excluir projeto');
    lixeira.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>';

    lixeira.addEventListener('click', function (evento) {
      evento.stopPropagation();
      if (confirm('Tem certeza que quer excluir este projeto?')) {
        projetos.splice(projetos.indexOf(dados), 1);
        localStorage.setItem('projetos', JSON.stringify(projetos));
        location.reload();   // recarrega e distribui os cards de novo
      }
    });

    card.addEventListener('click', function () {
      card.classList.toggle('aberta');
    });

    card.append(etiqueta, nome, descricao, lixeira);
    colunas[posicao % 3].append(card);
    posicao++;                      // soma 1
  }
});

document.querySelector('.vazio').hidden = projetos.some(function (p) {
  return p.status === 'Finalizado';
});