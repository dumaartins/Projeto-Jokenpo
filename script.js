// Selecionando os elementos
const btnPedra = document.getElementById('rock');
const btnPapel = document.getElementById('paper');
const btnTesoura = document.getElementById('scissors');
const pontuacaoJogador = document.querySelector('#pontuacao span');
const pontuacaoComputador = document.querySelector('#pontuacao-computador span');

// Variáveis para guardar os pontos
let pontosJogador = 0;
let pontosComputador = 0;

// Função que sorteia a jogada do computador
function jogadaComputador() {
    const opcoes = ['rock', 'paper', 'scissors'];
    const indiceAleatorio = Math.floor(Math.random() * 3);
    return opcoes[indiceAleatorio];
}

// Função que traduz os nomes para português
function traduzirJogada(jogada) {
    const traducao = {
        'rock': 'Pedra 🪨',
        'paper': 'Papel 📄',
        'scissors': 'Tesoura ✂️'
    };
    return traducao[jogada];
}

// Função principal que determina o vencedor
function jogar(escolhaJogador) {
    const escolhaComputador = jogadaComputador();
    
    console.log('Você escolheu:', traduzirJogada(escolhaJogador));
    console.log('Computador escolheu:', traduzirJogada(escolhaComputador));
    
    // Verifica o resultado
    let resultado = '';
    
    if (escolhaJogador === escolhaComputador) {
        resultado = '🤝 EMPATE!';
    } 
    else if (
        (escolhaJogador === 'rock' && escolhaComputador === 'scissors') ||
        (escolhaJogador === 'paper' && escolhaComputador === 'rock') ||
        (escolhaJogador === 'scissors' && escolhaComputador === 'paper')
    ) {
        resultado = '🎉 VOCÊ VENCEU!';
        pontosJogador++;
        pontuacaoJogador.textContent = pontosJogador;
    } 
    else {
        resultado = '😅 COMPUTADOR VENCEU!';
        pontosComputador++;
        pontuacaoComputador.textContent = pontosComputador;
    }
    
    // Mostra o resultado
    alert(`Você: ${traduzirJogada(escolhaJogador)}\nComputador: ${traduzirJogada(escolhaComputador)}\n\n${resultado}`);
}

// Adicionando eventos nos botões
btnPedra.addEventListener('click', () => jogar('rock'));
btnPapel.addEventListener('click', () => jogar('paper'));
btnTesoura.addEventListener('click', () => jogar('scissors'));

console.log('Jogo pronto! Boa sorte! 🎮');