const formulario = document.querySelector('.card');
const criar = document.querySelector('.criar');

const projetos = JSON.parse(localStorage.getItem('projetos')) || [];

criar.addEventListener('click', function () {
  const dados = {
    nome: formulario.querySelector('[name="nome"]').value.trim(),
    descricao: formulario.querySelector('[name="descricao"]').value,
    status: formulario.querySelector('[name="status"]').value
  };

  if (dados.nome === '') {
    alert('Dê um nome ao projeto.');
    return;   // para aqui e não guarda
  }

  projetos.push(dados);
  localStorage.setItem('projetos', JSON.stringify(projetos));

  if (dados.status === 'Pendente') {
    window.location.href = 'pendentes.html';
  } else {
    window.location.href = 'finalizados.html';
  }

  if (dados.status === 'Pendente') {
  criarCartao(dados);
  } else {
    window.location.href = 'finalizados.html';
    }
});
