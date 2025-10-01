// --- DADOS DO JOGO ---

const PONTUACAO_POR_NIVEL = {
  facil: 1,
  medio: 5,
  dificil: 10,
};

const ORDEM_NIVEIS = ["facil", "medio", "dificil"];

// Estrutura de Perguntas (Exemplos - 10 por nível)
const PERGUNTAS = {
  facil: [
    {
      pergunta: "Qual é a capital do Brasil?",
      opcoes: ["São Paulo", "Rio de Janeiro", "Brasília", "Belo Horizonte"],
      resposta: "Brasília",
    },
    {
      pergunta: "Quem é o atual Rei da Espanha?",
      opcoes: ["Filipe VI", "Fernando VII", "Juan Carlos I", "Carlos V"],
      resposta: "Filipe VI",
    },
    {
      pergunta: "Em qual continente fica o Egito?",
      opcoes: ["Ásia", "Europa", "África", "América"],
      resposta: "África",
    },
    {
      pergunta: "Qual esporte tem o termo 'Touchdown'?",
      opcoes: ["Futebol", "Basquete", "Futebol Americano", "Hóquei"],
      resposta: "Futebol Americano",
    },
    {
      pergunta: "Qual é a maior estrela do nosso sistema solar?",
      opcoes: ["Lua", "Marte", "Sol", "Vênus"],
      resposta: "Sol",
    },
    {
      pergunta: "Quantos jogadores tem um time de futebol em campo?",
      opcoes: ["10", "11", "12", "13"],
      resposta: "11",
    },
    {
      pergunta: "Qual instrumento musical tem teclas brancas e pretas?",
      opcoes: ["Violino", "Flauta", "Saxofone", "Piano"],
      resposta: "Piano",
    },
    {
      pergunta: "Qual é o nome da galáxia que contém a Terra?",
      opcoes: ["Andrômeda", "Via Láctea", "Triângulo", "Cigarra"],
      resposta: "Via Láctea",
    },
    {
      pergunta: "O que é um 'Hino'?",
      opcoes: [
        "Um tipo de dança",
        "Uma canção de louvor ou celebração",
        "Um prato típico",
        "Um tipo de poema",
      ],
      resposta: "Uma canção de louvor ou celebração",
    },
    {
      pergunta: "Qual país é famoso por ter a Torre Eiffel?",
      opcoes: ["Itália", "Alemanha", "França", "Reino Unido"],
      resposta: "França",
    },
  ],
  medio: [
    {
      pergunta: "Quem é considerado o 'rei do rock'?",
      opcoes: [
        "Michael Jackson",
        "Chuck Berry",
        "Freddie Mercury",
        "Elvis Presley",
      ],
      resposta: "Elvis Presley",
    },
    {
      pergunta: "Qual país é o maior em área na América do Sul?",
      opcoes: ["Argentina", "Chile", "Brasil", "Peru"],
      resposta: "Brasil",
    },
    {
      pergunta: "O que é o 'Renascimento' na História?",
      opcoes: [
        "Período de grandes guerras",
        "Movimento cultural e artístico na Europa",
        "A volta da monarquia",
        "Início da Revolução Industrial",
      ],
      resposta: "Movimento cultural e artístico na Europa",
    },
    {
      pergunta: "Qual nadador possui o maior número de medalhas olímpicas?",
      opcoes: ["Mark Spitz", "Ian Thorpe", "Michael Phelps", "Ryan Lochte"],
      resposta: "Michael Phelps",
    },
    {
      pergunta: "Qual é o gás mais abundante na atmosfera da Terra?",
      opcoes: ["Oxigênio", "Gás Carbônico", "Argônio", "Nitrogênio"],
      resposta: "Nitrogênio",
    },
    {
      pergunta: "Quem pintou a 'Mona Lisa'?",
      opcoes: [
        "Van Gogh",
        "Michelangelo",
        "Pablo Picasso",
        "Leonardo da Vinci",
      ],
      resposta: "Leonardo da Vinci",
    },
    {
      pergunta: "Qual o nome do canal que liga o Oceano Atlântico ao Pacífico?",
      opcoes: [
        "Canal de Suez",
        "Estreito de Gibraltar",
        "Canal do Panamá",
        "Estreito de Bering",
      ],
      resposta: "Canal do Panamá",
    },
    {
      pergunta: "O que é 'Jazz'?",
      opcoes: [
        "Um estilo de arquitetura",
        "Um gênero musical originado nos EUA",
        "Um tipo de dança clássica",
        "Uma bebida típica",
      ],
      resposta: "Um gênero musical originado nos EUA",
    },
    {
      pergunta: "Qual o maior oceano do mundo?",
      opcoes: ["Atlântico", "Índico", "Ártico", "Pacífico"],
      resposta: "Pacífico",
    },
    {
      pergunta:
        "Qual a banda de rock britânica famosa pela música 'Bohemian Rhapsody'?",
      opcoes: ["The Beatles", "Led Zeppelin", "Queen", "Pink Floyd"],
      resposta: "Queen",
    },
  ],
  dificil: [
    {
      pergunta: "Em que ano ocorreu a Queda de Constantinopla?",
      opcoes: ["1204", "1453", "1492", "1776"],
      resposta: "1453",
    },
    {
      pergunta: "Qual é a montanha mais alta fora da Ásia?",
      opcoes: [
        "Monte McKinley (Denali)",
        "Aconcágua",
        "Monte Fuji",
        "Monte Kilimanjaro",
      ],
      resposta: "Aconcágua",
    },
    {
      pergunta: "Quem escreveu o livro 'Cem Anos de Solidão'?",
      opcoes: [
        "Jorge Amado",
        "Julio Cortázar",
        "Pablo Neruda",
        "Gabriel García Márquez",
      ],
      resposta: "Gabriel García Márquez",
    },
    {
      pergunta: "Quem foi o jogador mais jovem a ganhar a Copa do Mundo FIFA?",
      opcoes: ["Pelé", "Ronaldo Fenômeno", "Kylian Mbappé", "Lionel Messi"],
      resposta: "Pelé",
    },
    {
      pergunta: "O que a sigla 'OPEC' representa?",
      opcoes: [
        "Organização de Países Europeus Contra o Petróleo",
        "Organização dos Produtores e Exportadores de Camarões",
        "Organização dos Países Exportadores de Petróleo",
        "Organização do Plano Econômico Comum",
      ],
      resposta: "Organização dos Países Exportadores de Petróleo",
    },
    {
      pergunta: "Qual é o único metal que é líquido à temperatura ambiente?",
      opcoes: ["Ferro", "Cobre", "Mercúrio", "Alumínio"],
      resposta: "Mercúrio",
    },
    {
      pergunta: "Em que ano ocorreu a Revolução Gloriosa na Inglaterra?",
      opcoes: ["1688", "1789", "1848", "1640"],
      resposta: "1688",
    },
    {
      pergunta: "Quem é creditado por inventar a teoria da relatividade?",
      opcoes: [
        "Isaac Newton",
        "Niels Bohr",
        "Albert Einstein",
        "Galileu Galilei",
      ],
      resposta: "Albert Einstein",
    },
    {
      pergunta: "Qual é a capital da Eslovênia?",
      opcoes: ["Bratislava", "Belgrado", "Zagreb", "Liubliana"],
      resposta: "Liubliana",
    },
    {
      pergunta: "Qual o nome do compositor da ópera 'As Bodas de Fígaro'?",
      opcoes: ["Beethoven", "Bach", "Mozart", "Wagner"],
      resposta: "Mozart",
    },
  ],
};

// --- ESTADO GLOBAL DO JOGO ---
let estadoJogo = {
  pontuacaoTotal: 0,
  acertosTotal: 0,
  nivelAtual: ORDEM_NIVEIS[0], // Começa sempre no 'facil'
  perguntaAtualIndex: 0,
  ranking: [], // { nome: 'Player', pontuacao: 160 }
};

// --- REFERÊNCIAS DOM ---
const $telas = document.querySelectorAll(".tela");
const $btnJogar = document.getElementById("btn-jogar");

// Tela de Transição
const $telaTransicao = document.getElementById("tela-transicao");
const $transicaoTitulo = document.getElementById("transicao-titulo");
const $transicaoMensagem = document.getElementById("transicao-mensagem");
const $pontuacaoParcial = document.getElementById("pontuacao-parcial");
const $btnProximoNivel = document.getElementById("btn-proximo-nivel");

// Tela do Quiz
const $quizTitulo = document.getElementById("quiz-titulo");
const $progressoPergunta = document.getElementById("progresso-pergunta");
const $textoPergunta = document.getElementById("texto-pergunta");
const $opcoesResposta = document.getElementById("opcoes-resposta");
const $btnProxima = document.getElementById("btn-proxima");
const $feedbackContainer = document.getElementById("feedback-container");

// Resultados e Ranking
const $acertosTotalSpan = document.getElementById("acertos-total");
const $pontuacaoFinalSpan = document.getElementById("pontuacao-final");
const $btnJogarNovamente = document.getElementById("btn-jogar-novamente");
const $btnSalvarRanking = document.getElementById("btn-salvar-ranking");
const $inputNome = document.getElementById("input-nome");
const $listaRanking = document.getElementById("lista-ranking");

// --- FUNÇÕES DE NAVEGAÇÃO E LÓGICA DE ESTADO ---

/**
 * Altera a tela visível.
 * @param {string} id Id da nova tela (ex: 'tela-inicial').
 */
function mudarTela(id) {
  $telas.forEach((tela) => {
    tela.classList.remove("ativo");
    if (tela.id === id) {
      tela.classList.add("ativo");
    }
  });
}

/**
 * Reseta o estado do jogo para o início.
 */
function resetarJogo() {
  estadoJogo.pontuacaoTotal = 0;
  estadoJogo.acertosTotal = 0;
  estadoJogo.nivelAtual = ORDEM_NIVEIS[0]; // Volta para o 'facil'
  estadoJogo.perguntaAtualIndex = 0;
  $inputNome.value = "";
  $btnSalvarRanking.disabled = false;
  $inputNome.disabled = false;
  mudarTela("tela-inicial");
}

/**
 * Inicia o quiz no nível atual.
 */
function iniciarNivel() {
  const nivel = estadoJogo.nivelAtual;

  // Configura o estado para o novo nível
  estadoJogo.perguntaAtualIndex = 0;

  mudarTela("tela-quiz");
  exibirProximaPergunta();
}

// --- FUNÇÕES DO QUIZ ---

/**
 * Exibe a próxima pergunta do nível atual.
 */
function exibirProximaPergunta() {
  const nivel = estadoJogo.nivelAtual;
  const index = estadoJogo.perguntaAtualIndex;
  const perguntaData = PERGUNTAS[nivel][index];

  // Verifica se o nível terminou
  if (!perguntaData) {
    finalizarNivel();
    return;
  }

  // 1. Atualiza elementos de controle
  const pontos = PONTUACAO_POR_NIVEL[nivel];
  $quizTitulo.textContent = `Nível Atual: ${nivel.toUpperCase()} (+${pontos} Pontos)`;
  $progressoPergunta.textContent = `Pergunta ${index + 1}/${
    PERGUNTAS[nivel].length
  }`;
  $textoPergunta.textContent = perguntaData.pergunta;
  $opcoesResposta.innerHTML = "";
  $feedbackContainer.innerHTML = "";
  $btnProxima.classList.add("oculto");
  $btnProxima.disabled = true;

  // 2. Cria e exibe os botões de resposta
  perguntaData.opcoes.forEach((opcao) => {
    const btn = document.createElement("button");
    btn.textContent = opcao;
    btn.dataset.resposta = opcao;
    btn.addEventListener("click", () =>
      checarResposta(btn, opcao, perguntaData.resposta)
    );
    $opcoesResposta.appendChild(btn);
  });
}

/**
 * Checa a resposta do jogador, atualiza a pontuação e fornece feedback visual.
 * @param {HTMLElement} btn O botão clicado.
 * @param {string} respostaSelecionada A resposta selecionada.
 * @param {string} respostaCorreta A resposta correta.
 */
function checarResposta(btn, respostaSelecionada, respostaCorreta) {
  const nivel = estadoJogo.nivelAtual;
  const todosBotoes = $opcoesResposta.querySelectorAll("button");

  // 1. Desabilita todos os botões de resposta para evitar cliques múltiplos
  todosBotoes.forEach((b) => (b.disabled = true));

  // 2. Feedback de Acerto/Erro e Pontuação
  if (respostaSelecionada === respostaCorreta) {
    btn.classList.add("resposta-correta");
    $feedbackContainer.innerHTML =
      '<span class="resposta-correta">✅ Correto!</span>';
    estadoJogo.acertosTotal++;
    estadoJogo.pontuacaoTotal += PONTUACAO_POR_NIVEL[nivel];
  } else {
    btn.classList.add("resposta-errada");
    $feedbackContainer.innerHTML =
      '<span class="resposta-errada">❌ Errado.</span>';

    // Destaca a resposta correta
    todosBotoes.forEach((b) => {
      if (b.dataset.resposta === respostaCorreta) {
        b.classList.add("resposta-correta");
      }
    });
  }

  // 3. Prepara para a próxima pergunta
  $btnProxima.classList.remove("oculto");
  $btnProxima.disabled = false;
}

/**
 * Lógica executada após o jogador terminar todas as perguntas de um nível.
 */
function finalizarNivel() {
  const nivelAtualIndex = ORDEM_NIVEIS.indexOf(estadoJogo.nivelAtual);
  const proximoNivelIndex = nivelAtualIndex + 1;

  if (proximoNivelIndex < ORDEM_NIVEIS.length) {
    // Ainda há níveis para jogar: exibe a tela de transição
    const proximoNivel = ORDEM_NIVEIS[proximoNivelIndex];

    $transicaoTitulo.textContent = `⭐ Parabéns! Nível ${estadoJogo.nivelAtual.toUpperCase()} Completo!`;
    $transicaoMensagem.textContent = `Prepare-se para o Nível ${proximoNivel.toUpperCase()}!`;
    $pontuacaoParcial.textContent = estadoJogo.pontuacaoTotal;
    $btnProximoNivel.textContent = `COMEÇAR NÍVEL ${proximoNivel.toUpperCase()}`;

    estadoJogo.nivelAtual = proximoNivel; // Atualiza o estado para o próximo nível

    mudarTela("tela-transicao");
  } else {
    // Todos os níveis foram completados
    finalizarJogo();
  }
}

/**
 * Lógica executada ao final do jogo (30 perguntas completas).
 */
function finalizarJogo() {
  $acertosTotalSpan.textContent = estadoJogo.acertosTotal;
  $pontuacaoFinalSpan.textContent = estadoJogo.pontuacaoTotal;
  renderizarRanking();
  mudarTela("tela-resultado");
}

// --- FUNÇÕES DO RANKING ---

/**
 * Adiciona a pontuação do jogador ao ranking e renderiza a lista.
 */
function salvarRanking() {
  const nome = $inputNome.value.trim().substring(0, 10) || "Anônimo";

  // Cria o novo objeto de score
  const novoScore = {
    nome: nome,
    pontuacao: estadoJogo.pontuacaoTotal,
    acertos: estadoJogo.acertosTotal,
  };

  // Adiciona ao ranking
  estadoJogo.ranking.push(novoScore);

  // Ordena o ranking (pontuação decrescente, e por acertos decrescente em caso de empate)
  estadoJogo.ranking.sort((a, b) => {
    if (b.pontuacao !== a.pontuacao) {
      return b.pontuacao - a.pontuacao;
    }
    return b.acertos - a.acertos;
  });

  // Atualiza a exibição
  renderizarRanking();

  // Desabilita o botão para evitar múltiplas submissões
  $btnSalvarRanking.disabled = true;
  $inputNome.disabled = true;
}

/**
 * Renderiza a lista do ranking na tela de resultados.
 */
function renderizarRanking() {
  $listaRanking.innerHTML = ""; // Limpa a lista

  if (estadoJogo.ranking.length === 0) {
    $listaRanking.innerHTML = "<li>Nenhum dado salvo ainda.</li>";
    return;
  }

  estadoJogo.ranking.forEach((entry, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
            <span>${index + 1}. ${entry.nome}</span> 
            <span>${entry.pontuacao} pts</span>
        `;
    $listaRanking.appendChild(li);
  });
}

// --- INICIALIZAÇÃO E EVENT LISTENERS ---

document.addEventListener("DOMContentLoaded", () => {
  // 1. Evento do botão Jogar (Tela Inicial)
  $btnJogar.addEventListener("click", () => {
    iniciarNivel(); // Começa no nível 'facil'
  });

  // 2. Evento do botão Próxima Pergunta
  $btnProxima.addEventListener("click", () => {
    estadoJogo.perguntaAtualIndex++;
    exibirProximaPergunta();
  });

  // 3. Evento do botão Próximo Nível (Tela de Transição)
  $btnProximoNivel.addEventListener("click", () => {
    iniciarNivel();
  });

  // 4. Evento do botão Salvar Ranking
  $btnSalvarRanking.addEventListener("click", salvarRanking);

  // 5. Evento do botão Jogar Novamente
  $btnJogarNovamente.addEventListener("click", resetarJogo);

  // Inicia o jogo na tela inicial
  renderizarRanking();
  mudarTela("tela-inicial");
});
