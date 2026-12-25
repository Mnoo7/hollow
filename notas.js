/*--BOTÃO--*/

let emEdicao = null;   // null = criando uma nota nova

const botao = document.querySelector('.nova-nota'); /*nomeia o botão nova-nota como botao*/
const formulario = document.querySelector('.form-nota');
const cards = document.querySelector('.grade-notas');
const vazio = document.querySelector('.vazio');
const lista = JSON.parse(localStorage.getItem('notas')) || [];  // ou lista vazia

function criarCartao(dados) {
  const nota = document.createElement('article');
  nota.className = 'nota';

  const titulo = document.createElement('h2');
  titulo.textContent = dados.titulo;

  const texto = document.createElement('p');
  texto.textContent = dados.texto;

  nota.append(titulo, texto);
  cards.children[lista.indexOf(dados) % 3].append(nota);

    const lixeira = document.createElement('button');
  lixeira.type = 'button';
  lixeira.className = 'lixeira';
  lixeira.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>';
  lixeira.setAttribute('aria-label', 'Excluir nota');
  nota.append(lixeira);

  nota.addEventListener('click', function () {
    nota.classList.toggle('aberta');   // abre ou fecha
  });

  lixeira.addEventListener('click', function () {
    if (!confirm('Tem certeza que quer excluir esta nota?')) {
      return;                          // clicou em Cancelar: para aqui
    }
    lista.splice(lista.indexOf(dados), 1);   // tira da lista
    localStorage.setItem('notas', JSON.stringify(lista));   // guarda de novo
    location.reload();                  
    vazio.hidden = lista.length > 0;
  });

    const editar = document.createElement('button');
  editar.type = 'button';
  editar.className = 'editar';
  editar.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1-5L16 4l4 4L9 19z"/></svg>';
  editar.setAttribute('aria-label', 'Editar nota');
  nota.append(editar);

  editar.addEventListener('click', function (evento) {
    evento.stopPropagation();
    emEdicao = dados;                  // lembra qual é
    campoTitulo.value = dados.titulo;  // preenche o formulário
    campoTexto.value = dados.texto;
    formulario.hidden = false;
    cards.hidden = true;
  });
}

botao.addEventListener('click', function () {  /*addEventListener('click', ...) quer dizer “quando clicarem nele, faça isto”.*/
  formulario.hidden = false;  /*formulario.hidden = false quer dizer “o escondido agora é falso”, ou seja, apareça.*/
  emEdicao = null;
  formulario.reset();
  cards.hidden = true;
  vazio.hidden = true;
});

const salvar = document.querySelector('.salvar');
const campoTitulo = formulario.querySelector('[name="titulo"]');
const campoTexto = formulario.querySelector('[name="texto"]');

salvar.addEventListener('click', function () {
  if (emEdicao) {                        // muda a que já existe
    emEdicao.titulo = campoTitulo.value;
    emEdicao.texto = campoTexto.value;
  } else {                               // cria uma nova
    lista.push({ titulo: campoTitulo.value, texto: campoTexto.value });
  }
  localStorage.setItem('notas', JSON.stringify(lista));
  criarColunas();             
  lista.forEach(criarCartao);            // e desenha de novo
  fecharFormulario(emEdicao = null);
});

criarColunas();                   // primeiro as colunas
lista.forEach(criarCartao);       // depois os cards
vazio.hidden = lista.length > 0;

const fechar = document.querySelector('.fechar');

function fecharFormulario() {
  formulario.reset();
  formulario.hidden = true;
  cards.hidden = false;
  vazio.hidden = lista.length > 0;
  emEdicao = null;
}

function criarColunas() {
  cards.innerHTML = '';
  for (let i = 0; i < 3; i++) {
    const coluna = document.createElement('div');
    coluna.className = 'coluna';
    cards.append(coluna);
  }
}

fechar.addEventListener('click', fecharFormulario);