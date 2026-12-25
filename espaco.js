const area = document.querySelector('.recentes');
const notas = JSON.parse(localStorage.getItem('notas')) || [];
const projetos = JSON.parse(localStorage.getItem('projetos')) || [];

// os últimos ficam no fim da lista, então invertemos
const pendentes = projetos.filter(function (p) {
  return p.status === 'Pendente';
}).reverse();
notas.reverse();

const escolhidos = [];
for (let i = 0; i < 3; i++) {       // pega um de cada, alternando
  if (pendentes[i]) {
    escolhidos.push({ tipo: 'Projeto pendente', titulo: pendentes[i].nome, texto: pendentes[i].descricao });
  }
  if (notas[i]) {
    escolhidos.push({ tipo: 'Nota', titulo: notas[i].titulo, texto: notas[i].texto });
  }
}

escolhidos.slice(0, 3).forEach(function (item) {   // só os 3 primeiros
  const card = document.createElement('article');
  card.className = 'recente';

  const tipo = document.createElement('small');
  tipo.textContent = item.tipo;
  const titulo = document.createElement('h2');
  titulo.textContent = item.titulo;
  const texto = document.createElement('p');
  texto.textContent = item.texto;

  card.append(tipo, titulo, texto);
  area.append(card);
});