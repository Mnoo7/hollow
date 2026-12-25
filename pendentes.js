const formulario = document.querySelector('.form-nota');
const campoNome = formulario.querySelector('[name="nome"]');
const campoDescricao = formulario.querySelector('[name="descricao"]');
let emEdicao = null;   // qual projeto está sendo editado

// 1. acha a caixa onde os cards entram

const cards = document.querySelector('.grade-notas');

// 2. pega os projetos guardados
const projetos = JSON.parse(localStorage.getItem('projetos')) || [];

// 3. para cada projeto, um de cada vez
projetos.forEach(function (dados) {

  // só os pendentes
  if (dados.status === 'Pendente') {
    const card = document.createElement('article');
    card.className = 'nota';

    const nome = document.createElement('h2');
    nome.textContent = dados.nome;

    const descricao = document.createElement('p');
    descricao.textContent = dados.descricao;

        // botão de finalizar
    const finalizar = document.createElement('button');
    finalizar.type = 'button';
    finalizar.className = 'finalizar';
    finalizar.textContent = 'Marcar como finalizado';

    finalizar.addEventListener('click', function (evento) {
      evento.stopPropagation();           // não abre o card junto
      dados.status = 'Finalizado';        // muda o status
      localStorage.setItem('projetos', JSON.stringify(projetos));
      card.remove();
      atualizarFrase();                      // sai desta página
    });

        // lixeira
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
        card.remove();
        atualizarFrase();
      }
    });   // fim da lixeira

    // lápis
    const editar = document.createElement('button');
    editar.type = 'button';
    editar.className = 'editar';
    editar.setAttribute('aria-label', 'Editar projeto');
    editar.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1-5L16 4l4 4L9 19z"/></svg>';

    editar.addEventListener('click', function (evento) {
      evento.stopPropagation();
      emEdicao = dados;
      campoNome.value = dados.nome;
      campoDescricao.value = dados.descricao;
      formulario.hidden = false;
    });   // fim do lápis

    card.addEventListener('click', function () {
      card.classList.toggle('aberta');
    });

    // coloca o card na tela
    card.append(nome, descricao, finalizar, lixeira, editar);
    cards.append(card);
  }   // fim do if
});   // fim do forEach

// daqui para baixo, fora do forEach: só precisa ser feito uma vez
document.querySelector('.salvar').addEventListener('click', function () {
  if (campoNome.value.trim() === '') {
    alert('Dê um nome ao projeto.');
    return;
  }
  emEdicao.nome = campoNome.value.trim();
  emEdicao.descricao = campoDescricao.value;
  localStorage.setItem('projetos', JSON.stringify(projetos));
  location.reload();
});

function atualizarFrase() {
  const vazio = document.querySelector('.vazio');
  vazio.hidden = projetos.some(function (p) {
    return p.status === 'Pendente';
  });
}

atualizarFrase();   // confere ao abrir a página