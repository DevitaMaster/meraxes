(() => {
  "use strict";

  const slidesByCarousel = {
    "portal-publico": {
      module: "02 / PORTAL PÚBLICO",
      slides: [
        { src: "./capturas-de-tela/site-publico/01-home.png", title: "Página inicial e busca rápida", description: "Vitrine personalizada por Tenant com busca direta e veículos recentes." },
        { src: "./capturas-de-tela/site-publico/02-catalogo.png", title: "Catálogo com filtros multicritério", description: "Filtragem combinada por marca, categoria, câmbio, ano, preço e quilometragem." },
        { src: "./capturas-de-tela/site-publico/03-detalhes-veiculo.png", title: "Ficha técnica e conversão", description: "Galeria de mídia, especificações completas e ações diretas de agendamento ou WhatsApp." },
        { src: "./capturas-de-tela/site-publico/04-agendamento-visita.png", title: "Agendamento de visita e test drive", description: "Fluxo integrado para agendamento de atendimento presencial diretamente pelo portal." },
        { src: "./capturas-de-tela/site-publico/05-venda-seu-automovel.png", title: "Captação de veículos", description: "Formulário estruturado para avaliação e entrada de veículos de terceiros no funil." },
        { src: "./capturas-de-tela/site-publico/06-sobre-nos.png", title: "Institucional e localização", description: "Apresentação da loja, horários de atendimento, contatos e mapa integrado." }
      ]
    },
    "gestao-veiculos": {
      module: "03 / OPERAÇÃO",
      slides: [
        { src: "./capturas-de-tela/operacao/avaliacoes-de-compra/01-painel-avaliacoes-compra.png", title: "Avaliações de Compra — Painel de Solicitações", description: "Centralização das solicitações recebidas pelo portal público, com triagem comercial, status e histórico de atendimento." },
        { src: "./capturas-de-tela/operacao/avaliacoes-de-compra/02-conversao-consignacao.png", title: "Avaliações de Compra — Conversão em Consignação", description: "Assistente de conversão de oportunidades qualificadas em operações estruturadas de consignação, com vínculo ou cadastro de cliente." },
        { src: "./capturas-de-tela/operacao/consignacoes/01-listagem-consignacoes.png", title: "Consignações — Gestão e Condições Comerciais", description: "Acompanhamento das consignações cadastradas, prazos, valores, comissões acordadas e situação operacional." },
        { src: "./capturas-de-tela/operacao/consignacoes/02-pre-visualizacao-contrato.png", title: "Consignações — Pré-visualização Contratual", description: "Conferência prévia do instrumento contratual gerado automaticamente a partir dos dados da operação antes da assinatura." },
        { src: "./capturas-de-tela/operacao/consignacoes/03-assinatura-publicacao.png", title: "Consignações — Assinatura e Liberação de Publicação", description: "Confirmação administrativa da assinatura com bloqueio de edição das condições comerciais e habilitação para publicação no catálogo." },
        { src: "./capturas-de-tela/operacao/veiculos/01-listagem-veiculos.png", title: "Veículos — Controle Operacional do Estoque", description: "Listagem central do estoque com indicadores de estado, disponibilidade, filtros operacionais e ações rápidas." },
        { src: "./capturas-de-tela/operacao/veiculos/02-galeria-fotos.png", title: "Veículos — Galeria de Mídia e Imagem de Capa", description: "Gerenciamento de fotografias e definição obrigatória da imagem de capa como pré-requisito para publicação na vitrine." },
        { src: "./capturas-de-tela/operacao/veiculos/03-checklist-veiculo.png", title: "Veículos — Checklist de Preparação Comercial", description: "Conferências documentais, estruturais e comerciais para liberação segura do veículo à venda." },
        { src: "./capturas-de-tela/operacao/clientes/01-listagem-clientes.png", title: "Clientes — Base Unificada PF e PJ", description: "Cadastro centralizado de pessoas físicas e jurídicas com busca indexada por documento ou contato e controle de situação cadastral." },
        { src: "./capturas-de-tela/operacao/agendamentos/01-painel-agendamentos.png", title: "Agendamentos — Painel de Visitas e Atendimentos", description: "Gestão integrada das visitas solicitadas pelo portal público, vinculando interessados, veículos e etapas de atendimento." },
        { src: "./capturas-de-tela/operacao/veiculos/04-reserva-veiculo.png", title: "Veículos — Reserva Transacional", description: "Fluxo controlado de reserva de veículo por cliente e prazo definido, respeitando pré-condições de estado do estoque." },
        { src: "./capturas-de-tela/operacao/contratos/02-gerenciamento-modelos-contrato.png", title: "Contratos — Catálogo e Versionamento de Modelos", description: "Governança de templates contratuais segmentados por operação (Venda e Consignação), perfil (PF e PJ) e histórico de versões." },
        { src: "./capturas-de-tela/operacao/contratos/03-edicao-modelos-contrato.png", title: "Contratos — Editor com Variáveis Dinâmicas", description: "Parametrização de cláusulas com placeholders estruturados (`{{empresa.*}}`, `{{cliente.*}}`, `{{veiculo.*}}`) e alertas de campos opcionais." },
        { src: "./capturas-de-tela/operacao/contratos/01-detalhes-do-contrato.png", title: "Contratos — Snapshot Documental Imutável", description: "Consulta do contrato formalizado no servidor com conteúdo protegido contra edição no navegador, hash de origem, série e revisão." }
      ]
    },
    "fluxo-financeiro": { module: "04 / FINANCEIRO", slides: [] }
  };

  const cards = [...document.querySelectorAll("[data-carousel]")];
  const lightbox = document.getElementById("showcase-lightbox");
  if (!cards.length || !lightbox) return;

  const modal = {
    module: lightbox.querySelector("[data-lightbox-module]"),
    counter: lightbox.querySelector("[data-lightbox-counter]"),
    title: lightbox.querySelector("[data-lightbox-title]"),
    description: lightbox.querySelector("[data-lightbox-description]"),
    image: lightbox.querySelector("[data-lightbox-image]"),
    imageScroll: lightbox.querySelector("[data-lightbox-scroll]"),
    previous: lightbox.querySelector("[data-lightbox-prev]"),
    next: lightbox.querySelector("[data-lightbox-next]"),
    close: lightbox.querySelector(".lightbox-close")
  };

  let activeCarousel = null;
  let returnFocus = null;

  const getSlide = carousel => carousel.config.slides[carousel.index];
  const moduleLabel = carousel => carousel.config.module.split(" / ").slice(1).join(" / ");
  const updateCounter = carousel => {
    carousel.counter.textContent = carousel.config.slides.length
      ? `${carousel.index + 1} / ${carousel.config.slides.length}`
      : "1 / 1";
  };

  const renderCard = (carousel, animate = false) => {
    const slide = getSlide(carousel);
    updateCounter(carousel);
    if (!slide) return;
    if (animate) carousel.caption.classList.add("is-changing");
    const image = new Image();
    image.onload = () => {
      carousel.image.src = slide.src;
      carousel.image.alt = `${moduleLabel(carousel)} — ${slide.title}`;
      carousel.title.textContent = slide.title;
      carousel.description.textContent = slide.description;
      carousel.caption.classList.remove("is-changing");
      carousel.image.classList.remove("is-changing");
    };
    image.onerror = () => {
      carousel.caption.classList.remove("is-changing");
      carousel.image.classList.remove("is-changing");
      carousel.description.textContent = "Não foi possível carregar esta captura.";
    };
    if (animate) carousel.image.classList.add("is-changing");
    image.src = slide.src;
  };

  cards.forEach(card => {
    const config = slidesByCarousel[card.dataset.carousel];
    if (!config) return;
    const carousel = {
      card, config, index: 0,
      image: card.querySelector("[data-carousel-image]"),
      counter: card.querySelector("[data-counter]"),
      title: card.querySelector("[data-slide-title]"),
      description: card.querySelector("[data-slide-description]"),
      caption: card.querySelector(".carousel-caption"),
      previous: card.querySelector(".carousel-prev"),
      next: card.querySelector(".carousel-next"),
      expand: card.querySelector("[data-expand]")
    };
    carousel.navigate = delta => {
      const total = config.slides.length;
      if (total < 2) return;
      carousel.index = (carousel.index + delta + total) % total;
      renderCard(carousel, true);
      if (activeCarousel === carousel) renderLightbox();
    };
    if (config.slides.length) {
      renderCard(carousel);
      carousel.previous.disabled = config.slides.length < 2;
      carousel.next.disabled = config.slides.length < 2;
      carousel.expand.disabled = false;
      carousel.previous.addEventListener("click", () => carousel.navigate(-1));
      carousel.next.addEventListener("click", () => carousel.navigate(1));
      carousel.image.addEventListener("click", () => openLightbox(carousel));
      carousel.expand.addEventListener("click", () => openLightbox(carousel));
    }
    card.carousel = carousel;
  });

  const renderLightbox = () => {
    if (!activeCarousel) return;
    const slide = getSlide(activeCarousel);
    const total = activeCarousel.config.slides.length;
    modal.module.textContent = activeCarousel.config.module;
    modal.counter.textContent = `${activeCarousel.index + 1} / ${total}`;
    modal.title.textContent = slide.title;
    modal.description.textContent = slide.description;
    modal.image.src = slide.src;
    modal.image.alt = `${moduleLabel(activeCarousel)} — ${slide.title}`;
    modal.imageScroll.scrollTop = 0;
    modal.previous.disabled = total < 2;
    modal.next.disabled = total < 2;
  };

  const openLightbox = carousel => {
    activeCarousel = carousel;
    returnFocus = document.activeElement;
    renderLightbox();
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");
    modal.close.focus();
  };

  const closeLightbox = () => {
    if (!lightbox.classList.contains("is-open")) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");
    activeCarousel = null;
    if (returnFocus && typeof returnFocus.focus === "function") returnFocus.focus();
  };

  modal.previous.addEventListener("click", () => activeCarousel?.navigate(-1));
  modal.next.addEventListener("click", () => activeCarousel?.navigate(1));
  lightbox.querySelectorAll("[data-lightbox-close]").forEach(button => button.addEventListener("click", closeLightbox));

  document.addEventListener("keydown", event => {
    if (!lightbox.classList.contains("is-open")) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeLightbox();
      return;
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      activeCarousel?.navigate(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      activeCarousel?.navigate(1);
    } else if (event.key === "Tab") {
      const focusable = [...lightbox.querySelectorAll('button:not(:disabled), [tabindex="0"]')].filter(el => el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
})();
