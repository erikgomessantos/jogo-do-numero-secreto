// // Acessando o DOM eacessando a TAG <h1> e incluindo um texto
// let titulo = document.querySelector("h1");
// titulo.innerHTML = "Jogo do Número Secreto";

// // Acessando o DOM e a TAG <p> e incluindo um texto
// let paragrafo = document.querySelector("p");
// paragrafo.innerHTML = "Escolha um número entre 1 e 10";

// No código acima, estava havendo muita repetição, pois somente a TAG e o texto era mudado, todo o restante se repetia.
// Como boa prática e para evitar ficar repetindo linhas de código, utilizaremos uma função com parâmetros, que é um bloco de código que pode ser
// reaproveitado em diversos lugares do programa.

// Criando uma lista para armazenar todos os números já sorteados
let listaDenumerosJaSorteados = [];

let numeroMaximoDaLista = 10;

// Variável que armazena número aleatório gerado pela função gerarNumeroAleatorio()
let numeroSecreto = gerarNumeroAleatorio();
// Variável que serve para utilizarmos o contador de tentativas. Inicia com valor de 1
let tentativas = 1;

// Criando a função e passando o parâmetro tag
function exibirTextoNaTela(tag, texto) {
    let campos = document.querySelector(tag);
    campos.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female');
};

function exibirMensagemInicial() {
    exibirTextoNaTela("h1", "Jogo do Número Secreto");
    exibirTextoNaTela("p", "Escolha um número entre 1 e 10");
};
// Invocando a função
exibirMensagemInicial();

// Criando uma função para verificar o chute
function verificarChute() {
    let chute = document.querySelector("input").value;
    
    if ( chute == numeroSecreto ) {
        exibirTextoNaTela("h1", "Acertou");

        let palavraTentativa = tentativas > 1 ? "tentativas" : "tentativa";
        let mensagemTentativas = `Você descobriu o número secreto ${numeroSecreto} com ${tentativas} ${palavraTentativa}`;
       
        exibirTextoNaTela("p", mensagemTentativas);

        document.getElementById("reiniciar").removeAttribute("disabled");

    } else
        if ( chute > numeroSecreto ) {
            exibirTextoNaTela("p", `O número secreto é menor que ${chute}`)
        } else {
            exibirTextoNaTela("p", `O número secreto é maior que ${chute}`)
        
            tentativas++;
            // Criando função para limpar o campo, caso não haja acerto da tentativa
        }    limparCampo();
};

// Verificando se o número aleatório já existe na lista, e gerando um número aleatório
function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroMaximoDaLista + 1);
    let quantidadeDeNumerosNaLista = listaDenumerosJaSorteados.length;

    // Verificação para limpar a lista, caso todos os números de 1 à 10 já tenham sido sorteados
    if ( quantidadeDeNumerosNaLista == numeroMaximoDaLista) {
        listaDenumerosJaSorteados = [];
    };

    if ( listaDenumerosJaSorteados.includes(numeroEscolhido)) {
        // Recursão, caso o número escolhido já exista na lista, é retornado a função para que seja gerado um novo número aleatório
        return gerarNumeroAleatorio(); 
    } else {
        listaDenumerosJaSorteados.push(numeroEscolhido);
        return numeroEscolhido;
    }
};

function limparCampo() {
    chute = document.querySelector("input");
    chute.value = ("");
};

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    tentativas = 1;
    exibirMensagemInicial();
    limparCampo();
    document.getElementById("reiniciar").setAttribute("disabled", true);
};