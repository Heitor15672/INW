const tela = document.getElementById("tela");
const btn1 = document.getElementById("jogador1");
const btn2 = document.getElementById("jogador2");
const iniciar = document.getElementById("iniciar");
const msg = document.getElementById("mensagem");
const placar1 = document.getElementById("placar1");
const placar2 = document.getElementById("placar2");

let pronto = false;
let pontos1 = 0, pontos2 = 0;

iniciar.onclick = () => {
  msg.textContent = "Espere ficar verde...";
  tela.style.background = "gray";
  pronto = false;

  setTimeout(() => {
    tela.style.background = "green";
    msg.textContent = "Clique agora!";
    pronto = true;
  }, Math.random() * 3000 + 2000);
};

function jogar(jogador) {
  if (pronto) {
    if (jogador === 1) { pontos1++; placar1.textContent = pontos1; msg.textContent = "Jogador 1 venceu!"; }
    else { pontos2++; placar2.textContent = pontos2; msg.textContent = "Jogador 2 venceu!"; }
    pronto = false;
  } else {
    msg.textContent = `Jogador ${jogador} clicou antes da hora!`;
  }
  tela.style.background = "gray";
}

btn1.onclick = () => jogar(1);
btn2.onclick = () => jogar(2);
