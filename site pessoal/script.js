// E-mail que recebe as mensagens do formulário de contato (troque pelo seu)
const MEU_EMAIL = "seuemail@exemplo.com";

// Abre e fecha o menu no celular
const botaoMenu = document.getElementById("menu-botao");
const linksMenu = document.getElementById("menu-links");

botaoMenu.addEventListener("click", function () {
  const aberto = linksMenu.classList.toggle("aberto");
  botaoMenu.textContent = aberto ? "Fechar" : "Menu";
  botaoMenu.setAttribute("aria-expanded", aberto);
});

linksMenu.addEventListener("click", function () {
  linksMenu.classList.remove("aberto");
  botaoMenu.textContent = "Menu";
  botaoMenu.setAttribute("aria-expanded", "false");
});

// Formulário de contato: abre o aplicativo de e-mail com a mensagem pronta
const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const quem = document.getElementById("quem").value.trim();
  const mensagem = document.getElementById("mensagem").value.trim();

  const assunto = encodeURIComponent("Contato pelo site - " + quem);
  const corpo = encodeURIComponent(mensagem + "\n\n" + quem);

  window.location.href = "mailto:" + MEU_EMAIL + "?subject=" + assunto + "&body=" + corpo;
  document.getElementById("aviso").hidden = false;
});