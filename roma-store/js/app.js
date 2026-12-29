(function () {
  'use strict';

  /* ==================================================================
     PREÇOS AQUI
     ------------------------------------------------------------------
     Edite abaixo o preço atual (preco), o preço antigo (precoAntigo)
     e o selo de desconto (desconto) de cada produto.
     O card da loja e o painel de detalhes usam esses valores.
     Para esconder o preço antigo ou o desconto, deixe '' (vazio).
     ================================================================== */
  var PRECOS = {
    'ativar-windows':           { preco: 'R$ 9,90', precoAntigo: 'R$ 29,90', desconto: '33% OFF' },
    'windows-10-para-jogos':    { preco: 'R$ 9,90', precoAntigo: 'R$ 49,90', desconto: '40% OFF' },
    'nitrox':                   { preco: 'R$ 17,90', precoAntigo: 'R$ 29,90', desconto: '33% OFF' },
    'script-de-otimizacao':     { preco: 'R$ 12,90', precoAntigo: 'R$ 24,90', desconto: '40% OFF' },
    'vyron':                    { preco: 'R$ 14,90', precoAntigo: 'R$ 34,90', desconto: '29% OFF' },
    'axeus':                    { preco: 'R$ 24,90', precoAntigo: 'R$ 34,90', desconto: '29% OFF' },
    'otimizacao-basica':        { preco: 'R$ 24,90', precoAntigo: 'R$ 29,90', desconto: '33% OFF' },
    'otimizacao-avancada':      { preco: 'R$ 34,90', precoAntigo: 'R$ 44,90', desconto: '33% OFF' },
    'otimizacao-extrema':       { preco: 'R$ 54,90', precoAntigo: 'R$ 59,90', desconto: '33% OFF' },
    'otimizacao-roma-max':      { preco: 'R$ 74,90', precoAntigo: 'R$ 89,90', desconto: '33% OFF' },
    'windows-10-glass':         { preco: '', precoAntigo: '', desconto: '' },
    'windows-10-otm':           { preco: '', precoAntigo: '', desconto: '' },
    'windows-11-otm':           { preco: '', precoAntigo: '', desconto: '' }
  };
  /* ======================= FIM DOS PREÇOS =========================== */

  /* ==================================================================
     DESCRIÇÃO AQUI
     ------------------------------------------------------------------
     Edite abaixo a descrição e a lista de itens de cada produto.
     O texto de "descricao" aparece no painel de detalhes do produto e
     cada item de "itens" vira um tópico com bolinha roxa.
     ================================================================== */
  var DESCRICOES = {
    'ativar-windows': {
      descricao: '🔑 Ative seu Windows e aproveite todos os recursos do sistema sem limitações de ativação!\n\nROMA STORE — Tecnologia, confiança e praticidade!',
      itens: [
        '♾️ Ativação vitalícia: ativação permanente, sem necessidade de renovar periodicamente, conforme o tipo de licença.',
        '🛡️ 100% seguro: processo realizado por um método confiável e sem modificações desnecessárias no sistema.',
        '💻 Windows ativado: tenha acesso aos recursos de personalização e às configurações de ativação.',
        '⚡ Prático e rápido: procedimento simples, com orientação para realizar a ativação.',
        '✅ Mais tranquilidade: evite avisos de ativação quando a licença utilizada oferecer ativação permanente.'
      ]
    },
    'windows-10-para-jogos': {
      descricao: '🎮 Windows 10 Gamer — mais leve e otimizado!',
      itens: [
        '🚀 Windows mais leve: sistema otimizado para consumir menos recursos.',
        '⚡ Mais desempenho: ajustes voltados para melhorar a fluidez do computador.',
        '🎯 Mais FPS: foco em aproveitar melhor o potencial do hardware.',
        '🎮 Foco total em jogos: pensado para quem utiliza o PC principalmente para jogar.',
        '🔧 Otimizações aplicadas: configurações ajustadas para uma experiência mais enxuta e responsiva.',
        '💻 Ideal para gamers: uma alternativa para quem busca um Windows mais leve e eficiente.'
      ]
    },
    'windows-10-glass': {
      descricao: '🪟 O Windows 10 Glass é uma versão personalizada do Windows 10 com efeitos de transparência e vidro, além de otimizações para deixar o sistema mais leve, bonito e com a sua cara.\n\nWindows 10 Glass — Transparência, desempenho e personalização!',
      itens: [
        '✨ Efeitos de vidro: transparência e visual moderno em janelas e elementos do sistema.',
        '🚀 Windows otimizado: ajustes para deixar o sistema mais leve e responsivo.',
        '🎨 Mais personalizado: aparência única, com visual glass e identidade própria.',
        '💻 Base Windows 10: a praticidade do Windows 10 com um visual renovado.',
        '⏳ Em breve: produto em preparação na Roma Store.'
      ]
    },
    'windows-10-otm': {
      descricao: '⚡ O Windows 10 Otimizado é uma versão do Windows 10 otimizada para oferecer mais desempenho, leveza e fluidez no uso diário e nos jogos.\n\nWindows 10 Otimizado — Seu Windows 10 mais otimizado!',
      itens: [
        '🚀 Mais desempenho: ajustes para deixar o Windows 10 mais leve e rápido.',
        '🎮 Foco em jogos: configurações voltadas para melhorar a fluidez e os FPS.',
        '🧹 Sistema mais enxuto: menos processos e recursos desnecessários consumindo o PC.',
        '⚡ Resposta mais rápida: inicialização e uso diário mais ágeis.',
        '⏳ Em breve: produto em preparação na Roma Store.'
      ]
    },
    'windows-11-otm': {
      descricao: '⚡ O Windows 11 Otimizado é uma versão do Windows 11 otimizada para oferecer mais desempenho, leveza e fluidez no uso diário e nos jogos.\n\nWindows 11 Otimizado — Seu Windows 11 mais otimizado!',
      itens: [
        '🚀 Mais desempenho: ajustes para deixar o Windows 11 mais leve e rápido.',
        '🎮 Foco em jogos: configurações voltadas para melhorar a fluidez e os FPS.',
        '🧹 Sistema mais enxuto: menos processos e recursos desnecessários consumindo o PC.',
        '⚡ Resposta mais rápida: inicialização e uso diário mais ágeis.',
        '⏳ Em breve: produto em preparação na Roma Store.'
      ]
    },
    'nitrox': {
      descricao: '🚀 NITROX — Otimização avançada para PC\n\nO NITROX é um painel completo de otimização para Windows, desenvolvido para melhorar o desempenho do seu computador através de mais de 200 otimizações e scripts automatizados.',
      itens: [
        '⚡ +200 otimizações: um catálogo completo de ajustes para diferentes áreas do Windows.',
        '🤖 Otimização automática: scripts que executam ajustes automaticamente, facilitando todo o processo.',
        '🎮 Foco em desempenho: otimizações voltadas para melhorar a experiência em jogos e no uso diário.',
        '🔧 Scripts avançados: ajustes que vão além das configurações convencionais do Windows.',
        '🔄 Atualizações frequentes: o NITROX recebe atualizações com melhorias, novos recursos e otimizações.',
        '📊 Painel completo: diversas ferramentas reunidas em uma única interface, com praticidade e controle.'
      ]
    },
    'script-de-otimizacao': {
      descricao: '🚀 SCRIPT DE OTIMIZAÇÃO — Mais desempenho para seu PC!\n\nTenha mais controle sobre o desempenho do seu computador com um script desenvolvido para aplicar ajustes e otimizações diretamente no Windows.',
      itens: [
        '⚡ Melhor desempenho: ajustes para melhorar a resposta do sistema.',
        '🎮 Foco em jogos: configurações voltadas para uma experiência gamer mais fluida.',
        '🔧 Ajustes avançados: alterações em configurações do Windows que vão além do básico.',
        '🚀 Execução automática: aplique diversas otimizações de forma prática, sem precisar fazer tudo manualmente.',
        '💻 Mais praticidade: otimize seu PC por meio de um único script.'
      ]
    },
    'vyron': {
      descricao: '🖼️ O VYRON é um aplicativo de personalização visual com uma coleção de mais de 1.000 wallpapers para deixar seu celular ou computador com uma identidade única.\n\n(Todo mês são adicionados entre 100 e 1.000 wallpapers.)\n\nVYRON — Sua tela, seu estilo!',
      itens: [
        '🌌 +1.000 Wallpapers: uma biblioteca com milhares de imagens para explorar.',
        '🎨 Diversos estilos: encontre wallpapers minimalistas, gamers, abstratos, tecnológicos e muito mais.',
        '🖥️ Personalização: transforme a aparência do seu desktop ou celular com poucos cliques.',
        '🚀 Atualize seu visual: renove sua tela sempre que quiser e descubra novos estilos.'
      ]
    },
    'axeus': {
      descricao: '🖥️ O AXEUS 3.0 é um painel completo de personalização para Windows, criado para transformar a aparência do seu PC com liberdade, estilo e diversas opções de customização.\n\n(O Axeus recebe atualizações.)\n\nAXEUS 2.0 — Seu Windows. Seu estilo. Sua identidade.',
      itens: [
        '🎨 Temas personalizados: escolha entre vários temas para mudar completamente o visual do seu Windows.',
        '🚀 Dock personalizável: edite e configure sua Dock, alterando aparência, tamanho, posição, transparência e muito mais.',
        '🖥️ Customização do PC: personalize diferentes elementos do sistema e deixe o computador com a sua identidade.',
        '✨ Efeitos visuais: explore opções de transparência, desfoque e outros efeitos para deixar o Windows mais moderno.',
        '⚙️ Configurações avançadas: tenha diversas opções de personalização reunidas em um único painel.',
        '🎯 Interface moderna: controle suas personalizações de forma simples, organizada e intuitiva.'
      ]
    },
    'otimizacao-basica': {
      descricao: '🚀 Dê o primeiro passo para melhorar o desempenho do seu PC!\n\nA Otimização Básica é ideal para quem deseja deixar o Windows mais leve, organizado e responsivo, removendo arquivos desnecessários e ajustando configurações do sistema.\n\n📥 Requisito: é necessário ter o RustDesk baixado e instalado no computador para o atendimento remoto.\n\nIdeal para: quem busca uma melhoria inicial no desempenho, mais organização e uma experiência mais fluida no Windows.',
      itens: [
        '⚡ Ajustes básicos de desempenho do Windows.',
        '🚀 Redução de programas desnecessários na inicialização.',
        '🔧 Ajustes de configurações do sistema.',
        '💻 Organização e limpeza geral do Windows.',
        '📈 Melhor aproveitamento dos recursos do computador.',
        '🚀 E muito mais'
      ]
    },
    'otimizacao-avancada': {
      descricao: '⚡ Vá além do básico e extraia mais desempenho do seu PC!\n\nA Otimização Avançada é indicada para quem busca um nível superior de ajustes no Windows, com configurações mais profundas para melhorar o computador e deixar com seu desempenho máximo.\n\n📥 Requisito: é necessário ter o RustDesk baixado e instalado no computador para o atendimento remoto.\n\nIdeal para: usuários que desejam ir além dos ajustes convencionais e buscar um Windows mais otimizado e eficiente para jogos.',
      itens: [
        '🚀 Tudo da Básica + otimização avançada de serviços do Windows.',
        '⚡ Ajustes de desempenho e responsividade.',
        '🧠 Gerenciamento de processos em segundo plano.',
        '🎮 Ajustes voltados para desempenho em jogos.',
        '🔧 Otimização de configurações do sistema.',
        '🧹 Limpeza mais profunda de arquivos desnecessários.',
        '📉 Redução de consumo desnecessário de recursos.',
        '💻 Ajustes avançados no seu computador para o máximo de desempenho.',
        '🚀 E muito mais'
      ]
    },
    'otimizacao-extrema': {
      descricao: '👑 O nível máximo de otimização para quem exige mais do seu PC!\n\nA Otimização Extrema é voltada para usuários que desejam explorar ajustes ainda mais profundos do Windows, indo além das configurações convencionais para buscar o máximo aproveitamento possível do hardware.\n\n📥 Requisito: é necessário ter o RustDesk baixado e instalado no computador para o atendimento remoto.\n\nIdeal para: quem busca extrair o máximo potencial do computador, com ajustes mais agressivos e personalizados.',
      itens: [
        '⚡ Ajustes avançados e profundos do Windows.',
        '🚀 Otimização intensiva de serviços e processos.',
        '🧠 Gerenciamento avançado de memória RAM.',
        '🎮 Ajustes específicos para melhorar a experiência em jogos.',
        '🔧 Configurações avançadas de sistema e desempenho.',
        '📉 Redução de processos e tarefas desnecessárias.',
        '💻 Ajustes de inicialização e funcionamento do Windows.',
        '🛠️ Otimizações avançadas de recursos do sistema.',
        '📊 Análise e ajustes personalizados conforme o hardware.',
        '🚀 E muito mais'
      ]
    },
    'otimizacao-roma-max': {
      descricao: '💜 A experiência definitiva em otimização de computadores!\n\nA Roma Max é um serviço premium de otimização, desenvolvido para quem deseja ir além dos ajustes tradicionais e aproveitar ao máximo o potencial do seu hardware.\n\nCom uma abordagem mais completa e personalizada, reúne ajustes avançados, análise do sistema e configurações específicas para buscar o melhor equilíbrio entre desempenho, estabilidade e eficiência.\n\n📥 Requisito: é necessário ter o RustDesk baixado e instalado no computador para o atendimento remoto.\n\nIdeal para: quem procura uma experiência premium, com atenção especial aos detalhes e otimizações personalizadas para o próprio computador.\n\n🔥 ROMA MAX — NÃO É APENAS OTIMIZAR. É ELEVAR O NÍVEL DO SEU PC!',
      itens: [
        '👑 Análise completa do computador.',
        '⚡ Otimizações avançadas e personalizadas.',
        '🚀 Ajustes profundos do Windows.',
        '🧠 Gerenciamento e otimização de memória RAM.',
        '🎮 Ajustes voltados para jogos e desempenho.',
        '🔧 Configurações avançadas de sistema.',
        '📉 Revisão de processos e serviços desnecessários.',
        '💻 Ajustes específicos conforme o hardware.',
        '🛠️ Personalização e refinamento do sistema.',
        '📊 Foco em desempenho, estabilidade e responsividade.',
        '🚀 E muito mais'
      ]
    }
  };
  /* ====================== FIM DA DESCRIÇÃO ========================== */

  var sections = Array.prototype.slice.call(document.querySelectorAll('.cat-section'));
  var filters = Array.prototype.slice.call(document.querySelectorAll('.filter'));
  var searchInput = document.getElementById('searchInput');
  var emptyState = document.getElementById('emptyState');
  var activeFilter = 'todos';

  function normalize(text) {
    return (text || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }

  function applyFilters() {
    var term = normalize(searchInput ? searchInput.value : '');
    var totalVisible = 0;

    sections.forEach(function (section) {
      var sectionVisible = 0;

      section.querySelectorAll('.product').forEach(function (card) {
        var categoryOk = activeFilter === 'todos' || card.dataset.category === activeFilter;
        var haystack = normalize(card.dataset.search || card.textContent);
        var show = categoryOk && (!term || haystack.indexOf(term) !== -1);
        card.hidden = !show;
        if (show) sectionVisible++;
      });

      section.hidden = sectionVisible === 0;
      totalVisible += sectionVisible;
    });

    if (emptyState) emptyState.hidden = totalVisible !== 0;
  }

  filters.forEach(function (button) {
    button.addEventListener('click', function () {
      activeFilter = button.dataset.filter || 'todos';
      filters.forEach(function (btn) {
        var isActive = btn === button;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
  }

  // Imagem de reserva caso alguma imagem não carregue.
  function applyFallback(img) {
    if (!img || img.dataset.fallbackApplied) return;
    img.dataset.fallbackApplied = '1';
    img.src = img.dataset.fallback || 'assets/images/fallback.webp?v=20261229183941';
  }

  document.querySelectorAll('img').forEach(function (img) {
    img.addEventListener('error', function () {
      applyFallback(img);
    });
  });

  function trapTab(container, event) {
    if (event.key !== 'Tab') return;
    var focusables = Array.prototype.slice
      .call(container.querySelectorAll('a[href], button:not([disabled])'))
      .filter(function (el) { return el.offsetParent !== null; });
    if (!focusables.length) return;
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  // ---------- Modal de descrição da comunidade (ROMA Discord) ----------
  var modal = document.getElementById('discordModal');
  var modalClose = document.getElementById('discordModalClose');
  var lastFocused = null;

  function openDiscordModal(trigger) {
    if (!modal) return;
    lastFocused = trigger || document.activeElement;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    if (modalClose) modalClose.focus();
  }

  function closeDiscordModal() {
    if (!modal || !modal.classList.contains('open')) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    if (!document.querySelector('.detail.open')) document.body.classList.remove('modal-open');
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  document.querySelectorAll('[data-community]').forEach(function (card) {
    card.addEventListener('click', function (event) {
      event.preventDefault();
      openDiscordModal(card);
    });
  });

  if (modal) {
    if (modalClose) modalClose.addEventListener('click', closeDiscordModal);
    modal.addEventListener('click', function (event) {
      if (event.target.closest('[data-close-modal]')) closeDiscordModal();
    });
    modal.addEventListener('keydown', function (event) {
      trapTab(modal, event);
    });
  }

  // ---------- Mini painel de Suporte (topo) ----------
  var supportBtn = document.getElementById('supportToggle');
  var supportPanel = document.getElementById('supportPanel');

  function setSupportOpen(open) {
    if (!supportBtn || !supportPanel) return;
    supportBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    supportPanel.hidden = !open;
  }

  if (supportBtn && supportPanel) {
    supportBtn.addEventListener('click', function (event) {
      event.stopPropagation();
      setSupportOpen(supportPanel.hidden);
    });

    document.addEventListener('click', function (event) {
      if (!supportPanel.hidden && !event.target.closest('.support-menu')) {
        setSupportOpen(false);
      }
    });

    supportPanel.addEventListener('click', function (event) {
      if (event.target.closest('a')) setSupportOpen(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !supportPanel.hidden) {
        setSupportOpen(false);
        supportBtn.focus();
      }
    });
  }

  // ---------- Painel de detalhes do produto ----------
  var detail = document.getElementById('productDetail');
  var detailClose = document.getElementById('detailClose');
  var detailCategory = document.getElementById('detailCategory');
  var detailTitle = document.getElementById('detailTitle');
  var detailOldPrice = document.getElementById('detailOldPrice');
  var detailDiscountText = document.getElementById('detailDiscountText');
  var detailPriceBlock = document.getElementById('detailPriceBlock');
  var detailPrice = document.getElementById('detailPrice');
  var detailBuy = document.getElementById('detailBuy');
  var detailMainImage = document.getElementById('detailMainImage');
  var detailThumbs = document.getElementById('detailThumbs');
  var detailDescription = document.getElementById('detailDescription');
  var detailFeatures = document.getElementById('detailFeatures');
  var detailChipAutoText = document.getElementById('detailChipAutoText');
  var sideAutoTitle = document.getElementById('sideAutoTitle');
  var sideAutoText = document.getElementById('sideAutoText');
  var detailSecureText = document.getElementById('detailSecureText');
  var lastDetailFocus = null;

  var CATEGORY_LABELS = {
    comunidade: 'Comunidade',
    windows: 'Windows',
    otimizacao: 'Painéis de Otimização',
    'otimizacao-manual': 'Otimização Manual',
    personalizacao: 'Personalização'
  };

  var CART_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/>' +
    '<path d="M2.5 3h2.2l2.3 11.2a1.6 1.6 0 0 0 1.6 1.3h8.6a1.6 1.6 0 0 0 1.6-1.2L20.5 7H6"/></svg>';

  var WHATSAPP_ICON =
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
    '<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>' +
    '</svg>';

  function splitList(value) {
    return (value || '')
      .split('|')
      .map(function (item) { return item.trim(); })
      .filter(Boolean);
  }

  function setDetailImage(src, alt) {
    if (!detailMainImage) return;
    detailMainImage.dataset.fallbackApplied = '';
    detailMainImage.dataset.fallback = 'assets/images/fallback.webp?v=20261229183941';
    detailMainImage.src = src;
    detailMainImage.alt = alt || '';
  }

  // Aplica os preços do bloco "PREÇOS AQUI" nos cards e sincroniza com o painel.
  function applyPrices() {
    document.querySelectorAll('[data-product]').forEach(function (card) {
      var id = card.dataset.id;
      if (!id || !Object.prototype.hasOwnProperty.call(PRECOS, id)) return;
      var info = PRECOS[id] || {};
      var preco = (info.preco || '').trim();
      var precoAntigo = (info.precoAntigo || '').trim();
      var desconto = (info.desconto || '').trim();

      var currentEl = card.querySelector('.current-price');
      if (currentEl) currentEl.textContent = preco;

      var oldEl = card.querySelector('.old-price');
      if (oldEl) oldEl.textContent = precoAntigo;

      var discountText = card.querySelector('.discount-text');
      if (discountText) discountText.textContent = desconto;

      var priceTop = card.querySelector('.price-top');
      if (priceTop) priceTop.hidden = !(precoAntigo || desconto);

      card.dataset.price = preco;
      card.dataset.oldPrice = precoAntigo;
      card.dataset.discount = desconto;
    });
  }

  function openProductDetail(card) {
    if (!detail) return;
    var data = card.dataset;
    var title = data.title || 'Produto';

    lastDetailFocus = card;

    if (detailCategory) detailCategory.textContent = CATEGORY_LABELS[data.category] || 'Produto digital';
    if (detailTitle) detailTitle.textContent = title;
    if (detailOldPrice) detailOldPrice.textContent = data.oldPrice || '';
    if (detailDiscountText) detailDiscountText.textContent = data.discount || '';
    if (detailPrice) detailPrice.textContent = data.price || '';

    var priceTop = detailPriceBlock ? detailPriceBlock.querySelector('.price-top') : null;
    if (priceTop) priceTop.hidden = !(data.oldPrice || data.discount);
    if (detailPriceBlock) detailPriceBlock.hidden = !(data.price || data.oldPrice || data.discount);

    var info = DESCRICOES[data.id] || {};
    var descriptionText = info.descricao || data.description || '';
    if (detailDescription) detailDescription.textContent = descriptionText;

    if (detailFeatures) {
      detailFeatures.innerHTML = '';
      var featureItems = info.itens || splitList(data.features);
      featureItems.forEach(function (item) {
        var li = document.createElement('li');
        li.textContent = item;
        detailFeatures.appendChild(li);
      });
      detailFeatures.hidden = detailFeatures.children.length === 0;
    }

    // Galeria: imagens separadas por "|" em data-gallery. A primeira é a principal.
    var gallery = splitList(data.gallery);
    if (!gallery.length && data.image) gallery = [data.image];
    if (!gallery.length) {
      var cardImg = card.querySelector('.product-media img');
      if (cardImg) gallery = [cardImg.getAttribute('src')];
    }

    if (detailThumbs) {
      detailThumbs.innerHTML = '';
      gallery.forEach(function (src, index) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'detail-thumb' + (index === 0 ? ' is-active' : '');
        btn.setAttribute('aria-label', 'Ver imagem ' + (index + 1) + ' de ' + title);

        var img = document.createElement('img');
        img.src = src;
        img.alt = '';
        img.loading = 'lazy';
        img.decoding = 'async';
        img.dataset.fallback = 'assets/images/fallback.webp?v=20261229183941';
        img.addEventListener('error', function () { applyFallback(img); });
        btn.appendChild(img);

        btn.addEventListener('click', function () {
          setDetailImage(src, title);
          Array.prototype.forEach.call(detailThumbs.querySelectorAll('.detail-thumb'), function (b) {
            b.classList.toggle('is-active', b === btn);
          });
        });

        detailThumbs.appendChild(btn);
      });
    }

    if (gallery.length) {
      setDetailImage(gallery[0], title);
    } else {
      setDetailImage('assets/images/fallback.webp?v=20261229183941', title);
    }

    // Textos específicos de Otimização Manual (atendimento remoto via RustDesk + WhatsApp).
    var isManual = data.category === 'otimizacao-manual';
    if (detailChipAutoText) {
      detailChipAutoText.textContent = isManual ? 'Atendimento via RustDesk' : 'Entrega automática';
    }
    if (sideAutoTitle) {
      sideAutoTitle.textContent = isManual ? 'Atendimento remoto' : 'Entrega imediata';
    }
    if (sideAutoText) {
      sideAutoText.textContent = isManual
        ? 'O serviço é feito remotamente via RustDesk, com dia e horário combinados pelo WhatsApp.'
        : 'Receba seu produto imediatamente após o pagamento.';
    }
    if (detailSecureText) {
      detailSecureText.textContent = isManual
        ? 'Combine o pagamento e o horário pelo WhatsApp'
        : 'Pagamento processado com segurança pela Sunize';
    }

    // Botão de compra: link Sunize do produto, WhatsApp (Otimização Manual) ou "Em breve".
    var link = data.link !== undefined ? data.link : (card.getAttribute('href') || '');
    if (detailBuy) {
      if (link && link !== '#') {
        var isWhatsApp = /wa\.me|whatsapp\.com/i.test(link);
        detailBuy.href = link;
        detailBuy.classList.remove('is-disabled');
        detailBuy.removeAttribute('aria-disabled');
        if (isWhatsApp) {
          detailBuy.innerHTML = WHATSAPP_ICON + ' Contratar pelo WhatsApp';
          detailBuy.target = '_blank';
          detailBuy.rel = 'noopener noreferrer';
        } else {
          detailBuy.innerHTML = CART_ICON + ' Comprar agora';
          detailBuy.removeAttribute('target');
          detailBuy.removeAttribute('rel');
        }
      } else {
        detailBuy.removeAttribute('href');
        detailBuy.removeAttribute('target');
        detailBuy.removeAttribute('rel');
        detailBuy.classList.add('is-disabled');
        detailBuy.setAttribute('aria-disabled', 'true');
        detailBuy.textContent = 'Em breve';
      }
    }

    detail.classList.add('open');
    detail.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');

    var scroller = detail.querySelector('.detail-content');
    if (scroller) scroller.scrollTop = 0;
    if (detailClose) detailClose.focus();
  }

  function closeProductDetail() {
    if (!detail || !detail.classList.contains('open')) return;
    detail.classList.remove('open');
    detail.setAttribute('aria-hidden', 'true');
    if (!document.querySelector('.modal.open')) document.body.classList.remove('modal-open');
    if (lastDetailFocus && typeof lastDetailFocus.focus === 'function') lastDetailFocus.focus();
    lastDetailFocus = null;
  }

  document.querySelectorAll('[data-product]').forEach(function (card) {
    card.addEventListener('click', function (event) {
      if (event.defaultPrevented) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (event.button && event.button !== 0) return;
      event.preventDefault();
      openProductDetail(card);
    });
  });

  if (detail) {
    if (detailClose) detailClose.addEventListener('click', closeProductDetail);
    detail.addEventListener('click', function (event) {
      if (event.target.closest('[data-close-detail]')) closeProductDetail();
    });
    detail.addEventListener('keydown', function (event) {
      trapTab(detail, event);
    });
  }

  if (detailBuy) {
    detailBuy.addEventListener('click', function (event) {
      if (detailBuy.classList.contains('is-disabled')) event.preventDefault();
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeDiscordModal();
      closeProductDetail();
    }
  });

  // Ano no rodapé.
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Flocos de neve caindo (tema gelo). Não aparecem com "reduzir movimento" ativado.
  function initSnow() {
    var snow = document.getElementById('snow');
    if (!snow) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var count = window.innerWidth < 640 ? 12 : 26;
    var glyphs = ['\u2744', '\u2745', '\u2746'];
    var frag = document.createDocumentFragment();

    for (var i = 0; i < count; i++) {
      var flake = document.createElement('span');
      flake.className = 'snowflake';
      flake.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];

      var size = 7 + Math.random() * 15;
      var duration = 9 + Math.random() * 15;
      var drift = Math.round(Math.random() * 80 - 40);

      flake.style.left = (Math.random() * 100).toFixed(2) + 'vw';
      flake.style.fontSize = size.toFixed(1) + 'px';
      flake.style.setProperty('--o', (0.25 + Math.random() * 0.6).toFixed(2));
      flake.style.setProperty('--drift', drift + 'px');
      flake.style.animationDuration = duration.toFixed(1) + 's';
      flake.style.animationDelay = (-Math.random() * duration).toFixed(1) + 's';

      frag.appendChild(flake);
    }
    snow.appendChild(frag);
  }

  // Estado inicial (neve, preços e filtros).
  initSnow();
  applyPrices();
  applyFilters();
})();
