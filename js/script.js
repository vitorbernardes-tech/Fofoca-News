document.addEventListener("DOMContentLoaded", () => {
  const naSubpasta = window.location.pathname.includes("/pages/");
  const prefixo = naSubpasta ? ".." : ".";

  const header = document.querySelector("header.topo-site");
  const footer = document.querySelector("footer.final");

  // 1. Injeta o header
  if (header) {
    header.innerHTML = `
      <a href="${prefixo}/index.html" class="logo">Fofoca News</a>

      <button type="button" id="botao-tema" class="btn-tema" aria-pressed="false">
        Ativar modo escuro
      </button>

      <button
        type="button"
        id="botao-menu"
        class="btn-menu"
        aria-label="Abrir ou fechar menu de navegação"
        aria-expanded="false"
        aria-controls="menu-navegacao"
      >
        ☰
      </button>

      <nav id="menu-navegacao" class="nav-principal" aria-label="Navegação principal">
        <ul class="lista-nav">
          <li><a href="${prefixo}/index.html">Início</a></li>
          <li><a href="${prefixo}/pages/sobre.html">Sobre</a></li>
          <li><a href="${prefixo}/pages/noticias.html">Notícias</a></li>
          <li><a href="${prefixo}/pages/contato.html">Contato</a></li>
        </ul>
      </nav>
    `;
  }

  // 2. Injeta o footer
  if (footer) {
    footer.innerHTML = `
      <img src="${prefixo}/components/image.png" alt="Logo do Fofoca News" class="logo-rodape">
      <nav aria-label="Links do rodapé">
        <a href="${prefixo}/index.html">Início</a>
        <a href="${prefixo}/pages/sobre.html">Sobre</a>
        <a href="${prefixo}/pages/noticias.html">Notícias</a>
        <a href="${prefixo}/pages/contato.html">Contato</a>
      </nav>
      <p>© 2027 Fofoca News. Todos os direitos reservados.</p>
    `;
  }

  // 3. Modo escuro (sincronizado com o botão já criado)
  const botaoTema = document.getElementById("botao-tema");
  const elementoRaiz = document.documentElement;
  const CHAVE_TEMA = "tema-do-site";

  function obterTemaPreferido() {
    const temaSalvo = localStorage.getItem(CHAVE_TEMA);
    if (temaSalvo === "claro" || temaSalvo === "escuro") {
      return temaSalvo;
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "escuro"
      : "claro";
  }

  function aplicarTema(tema) {
    const ehEscuro = tema === "escuro";

    if (ehEscuro) {
      elementoRaiz.setAttribute("data-tema", "escuro");
    } else {
      elementoRaiz.removeAttribute("data-tema");
    }

    if (botaoTema) {
      botaoTema.textContent = ehEscuro
        ? "Desativar modo escuro"
        : "Ativar modo escuro";
      botaoTema.setAttribute("aria-pressed", String(ehEscuro));
    }

    localStorage.setItem(CHAVE_TEMA, tema);
  }

  aplicarTema(obterTemaPreferido());

  if (botaoTema) {
    botaoTema.addEventListener("click", () => {
      const estaEscuro = elementoRaiz.getAttribute("data-tema") === "escuro";
      aplicarTema(estaEscuro ? "claro" : "escuro");
    });
  }

  // 4. Menu hambúrguer no mobile
  const botaoMenu = document.getElementById("botao-menu");
  const menuNavegacao = document.getElementById("menu-navegacao");

  if (botaoMenu && menuNavegacao) {
    botaoMenu.addEventListener("click", () => {
      const estaAberto = menuNavegacao.classList.toggle("aberto");
      botaoMenu.setAttribute("aria-expanded", String(estaAberto));
    });

    menuNavegacao.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuNavegacao.classList.remove("aberto");
        botaoMenu.setAttribute("aria-expanded", "false");
      });
    });
  }
});