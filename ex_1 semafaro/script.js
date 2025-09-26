document.addEventListener('DOMContentLoaded', () => {
  
  const vermelho = document.getElementById('vermelho');
  const amarelo  = document.getElementById('amarelo');
  const verde    = document.getElementById('verde');
  const botao    = document.getElementById('botao');

  const cores = [vermelho, amarelo, verde];
  let indice = 0;

  function atualizarSemaforo() {
    cores.forEach(c => c.classList.remove('ativo'));
    cores[indice].classList.add('ativo');
  }

  botao.addEventListener('click', () => {
    indice = (indice + 1) % cores.length;
    atualizarSemaforo();
  });

  atualizarSemaforo();
});
