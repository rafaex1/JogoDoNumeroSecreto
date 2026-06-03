let listaDeNumerosSorteados = [];
let numeroLimite = 100 ;
let numeroSecreto = gerarNumeroAleatorio();
let tentativa = 1
function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.2; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }
}
function mensagemInicial () {
exibirTextoNaTela('h1', 'Jogo do número secreto');
exibirTextoNaTela('p', 'Escolha um número entre 1 e 100');
}

mensagemInicial()

function verificarChute() {
    let chute = document.querySelector('input').value;
    if (chute == numeroSecreto) {
        exibirTextoNaTela('h1','parabens! ');
        let palavraTentativa = tentativa > 1 ?'tentativas' : 'tentativa' ;
        let numeroDeTentativas = `você acertou o numero secreto ${numeroSecreto} com ${tentativa} ${palavraTentativa}`
        exibirTextoNaTela('p', numeroDeTentativas );
        document.getElementById ('reiniciar').removeAttribute('disabled');
    } else {
        if (chute > numeroSecreto) {
            exibirTextoNaTela('h1','você errou'),
            exibirTextoNaTela('p','o numero secreto é menor');
        } else {
            exibirTextoNaTela('h1', 'você errou');
            exibirTextoNaTela('p', 'o numero secreto é maior');
        }
        tentativa++;
        limparCampo();
    }
}

function limparCampo() {
    chute = document.querySelector('input');
    chute.value = '';
}

function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeDeNumerosSorteados = listaDeNumerosSorteados.length;

    if (quantidadeDeNumerosSorteados == numeroLimite) {
        listaDeNumerosSorteados = [];
    }
    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();}
        else {
            listaDeNumerosSorteados.push(numeroEscolhido);
            console.log(listaDeNumerosSorteados);
            return numeroEscolhido;
        }
    
}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativa = 1 ;
    mensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled',true);
}










