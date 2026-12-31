/* ============================================================================
   SCRIPT.JS — INTERAÇÕES DO SITE DE CASAMENTO (Victor & Sabrina)
   ----------------------------------------------------------------------------
   Este arquivo controla quatro comportamentos da página:
   1. Contagem regressiva até 04/04/2027 às 19h.
   2. Carrossel de fotos da seção "Nossa História" (setas, bolinhas,
      deslize com o dedo e troca automática suave).
   3. Menu superior que aparece só no início e some ao rolar a página.
   4. Animações de aparecimento (.revelar) quando cada seção entra na tela.
   Todos os blocos têm comentários explicando o funcionamento.
   ============================================================================ */

/* ----------------------------------------------------------------------------
   1) CONTAGEM REGRESSIVA
   Calcula quanto falta para 04 de abril de 2027 às 14h30 (horário de
   Brasília) e atualiza os quatro números a cada segundo.
   ---------------------------------------------------------------------------- */
(function contagemRegressiva() {
  // Data-alvo do casamento (mês 3 = abril, pois no JavaScript janeiro é 0)
  const dataCasamento = new Date(2027, 3, 4, 14, 30, 0);

  // Referências aos elementos da contagem no HTML (por id)
  const elDias = document.getElementById('cdDias');
  const elHoras = document.getElementById('cdHoras');
  const elMinutos = document.getElementById('cdMinutos');
  const elSegundos = document.getElementById('cdSegundos');
  if (!elDias) return; // se não encontrar, encerra sem erro

  // Preenche os números com zeros à esquerda (ex.: 05 em vez de 5)
  function completar(numero, casas) {
    return String(numero).padStart(casas, '0');
  }

  // Função executada a cada segundo para atualizar a contagem
  function atualizar() {
    const agora = new Date();
    const diferenca = dataCasamento - agora; // milissegundos restantes

    if (diferenca <= 0) {
      // Chegou o grande dia: zera tudo e encerra o contador
      elDias.textContent = '000';
      elHoras.textContent = '00';
      elMinutos.textContent = '00';
      elSegundos.textContent = '00';
      clearInterval(timer);
      return;
    }

    const totalSegundos = Math.floor(diferenca / 1000);
    const dias = Math.floor(totalSegundos / 86400);
    const horas = Math.floor((totalSegundos % 86400) / 3600);
    const minutos = Math.floor((totalSegundos % 3600) / 60);
    const segundos = totalSegundos % 60;

    elDias.textContent = completar(dias, 3);
    elHoras.textContent = completar(horas, 2);
    elMinutos.textContent = completar(minutos, 2);
    elSegundos.textContent = completar(segundos, 2);
  }

  atualizar(); // mostra os valores imediatamente, sem esperar 1 segundo
  const timer = setInterval(atualizar, 1000); // depois, atualiza a cada segundo
})();

/* ----------------------------------------------------------------------------
   2) CARROSSEL DE FOTOS (seção Nossa História)
   - Avança/volta com as setas e com as bolinhas.
   - Aceita deslize com o dedo (arrastar) no celular.
   - Troca automaticamente a cada 5 segundos, pausando ao passar o mouse
     ou ao tocar na foto.
   ---------------------------------------------------------------------------- */
(function carrosselDeFotos() {
  const trilha = document.getElementById('carrosselTrilha');
  const btnAnterior = document.getElementById('btnAnterior');
  const btnProximo = document.getElementById('btnProximo');
  const pontosBox = document.getElementById('carrosselPontos');
  if (!trilha) return;

  const slides = trilha.querySelectorAll('.carrossel__slide');
  let indice = 0;      // foto atual
  let timerAuto = null; // guarda o temporizador da troca automática

  /* Quantas fotos aparecem por vez conforme a largura da tela.
     No celular é 1; no computador (media-query.css) são 2. */
  function fotosPorVez() {
    return window.innerWidth >= 1024 ? 2 : 1;
  }
  function indiceMaximo() {
    return Math.max(0, slides.length - fotosPorVez());
  }

  // Cria as bolinhas de navegação (uma para cada posição possível)
  function criarPontos() {
    pontosBox.innerHTML = '';
    for (let i = 0; i <= indiceMaximo(); i++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('aria-label', 'Ir para a foto ' + (i + 1));
      btn.addEventListener('click', () => irPara(i));
      pontosBox.appendChild(btn);
    }
    marcarPontoAtivo();
  }

  // Destaca a bolinha correspondente à foto atual
  function marcarPontoAtivo() {
    const botoes = pontosBox.querySelectorAll('button');
    botoes.forEach((btn, i) => btn.classList.toggle('ativo', i === indice));
  }

  // Desliza a trilha até a foto indicada
  function irPara(novoIndice) {
    indice = Math.min(Math.max(novoIndice, 0), indiceMaximo());
    const larguraSlide = slides[0].getBoundingClientRect().width;
    trilha.scrollTo({ left: indice * larguraSlide, behavior: 'smooth' });
    marcarPontoAtivo();
    reiniciarAuto();
  }

  // Avança uma foto (voltando ao início ao chegar na última)
  function proxima() {
    irPara(indice >= indiceMaximo() ? 0 : indice + 1);
  }
  // Volta uma foto (indo para a última ao estar na primeira)
  function anterior() {
    irPara(indice <= 0 ? indiceMaximo() : indice - 1);
  }

  // Troca automática suave a cada 5 segundos
  function iniciarAuto() {
    pararAuto();
    timerAuto = setInterval(proxima, 5000);
  }
  function pararAuto() {
    if (timerAuto) clearInterval(timerAuto);
    timerAuto = null;
  }
  function reiniciarAuto() {
    iniciarAuto();
  }

  // Botões de seta
  btnProximo.addEventListener('click', proxima);
  btnAnterior.addEventListener('click', anterior);

  // Pausa a troca automática enquanto o visitante interage com o carrossel
  const carrosselEl = document.getElementById('carrossel');
  carrosselEl.addEventListener('mouseenter', pararAuto);
  carrosselEl.addEventListener('mouseleave', iniciarAuto);
  carrosselEl.addEventListener('touchstart', pararAuto, { passive: true });
  carrosselEl.addEventListener('touchend', iniciarAuto, { passive: true });

  // Sincroniza as bolinhas quando o visitante desliza com o dedo
  let tempoRolagem;
  trilha.addEventListener('scroll', () => {
    clearTimeout(tempoRolagem);
    tempoRolagem = setTimeout(() => {
      const larguraSlide = slides[0].getBoundingClientRect().width;
      if (larguraSlide > 0) {
        const novo = Math.round(trilha.scrollLeft / larguraSlide);
        if (novo !== indice && novo >= 0 && novo <= indiceMaximo()) {
          indice = novo;
          marcarPontoAtivo();
        }
      }
    }, 120);
  }, { passive: true });

  // Se a janela mudar de tamanho (ex.: girar o celular), recalcula tudo
  window.addEventListener('resize', () => {
    criarPontos();
    irPara(indice);
  });

  // Inicialização
  criarPontos();
  iniciarAuto();
})();

/* ----------------------------------------------------------------------------
   3) MENU SUPERIOR — aparece apenas no início da página
   Quando o visitante rola além da capa, o menu ganha a classe
   .menu-escondido e desaparece suavemente (definido no CSS).
   ---------------------------------------------------------------------------- */
(function menuDoTopo() {
  const menu = document.getElementById('menuTopo');
  if (!menu) return;

  function aoRolar() {
    // Esconde o menu depois que a rolagem passa de 65% da altura da tela
    const limite = window.innerHeight * 0.65;
    menu.classList.toggle('menu-escondido', window.scrollY > limite);
  }

  window.addEventListener('scroll', aoRolar, { passive: true });
  aoRolar(); // verifica já no carregamento da página
})();

/* ----------------------------------------------------------------------------
   4) ANIMAÇÕES AO APARECER (efeito "revelar")
   Elementos com a classe .revelar surgem suavemente quando entram na tela,
   usando a IntersectionObserver (navegador observa quando o elemento
   aparece). Depois de revelado, o elemento deixa de ser observado.
   ---------------------------------------------------------------------------- */
(function revelarAoRolar() {
  const elementos = document.querySelectorAll('.revelar');
  if (!('IntersectionObserver' in window)) {
    // Navegadores antigos: mostra tudo de uma vez
    elementos.forEach((el) => el.classList.add('visivel'));
    return;
  }

  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('visivel');
          observador.unobserve(entrada.target); // anima uma única vez
        }
      });
    },
    { threshold: 0.15 } // revela quando 15% do elemento estiver visível
  );

  elementos.forEach((el) => observador.observe(el));
})();
