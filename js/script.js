const botaoTema = document.getElementById("botao-tema");
const elementoRaiz = document.documentElement;
const CHAVE_TEMA = "tema-do-site";

function obterTemaPreferido() {
  const temaSalvo = localStorage.getItem(CHAVE_TEMA);

  if (temaSalvo === "claro" || temaSalvo === "escuro") {
    return temaSalvo;
  }

  const sistemaPrefereEscuro = window.matchMedia("(prefers-color-scheme: dark)").matches;
  return sistemaPrefereEscuro ? "escuro" : "claro";
}

function aplicarTema(tema) {
  if (tema === "escuro") {
    elementoRaiz.setAttribute("data-tema", "escuro");
    if (botaoTema) {
      botaoTema.textContent = "Desativar modo escuro";
      botaoTema.setAttribute("aria-pressed", "true");
    }
  } else {
    elementoRaiz.removeAttribute("data-tema");
    if (botaoTema) {
      botaoTema.textContent = "Ativar modo escuro";
      botaoTema.setAttribute("aria-pressed", "false");
    }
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

// Menu hambúrguer no mobile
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