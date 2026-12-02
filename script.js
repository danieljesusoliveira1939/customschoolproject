document.addEventListener("DOMContentLoaded", () => {
  // 1. Faz a página aparecer suavemente assim que carrega
  document.body.classList.add("pagina-visivel");

  // 2. Intercepta os cliques nos links do menu para fazer a saída suave
  const links = document.querySelectorAll(".nav-links a");

  links.forEach(link => {
    link.addEventListener("click", (evento) => {
      const destino = link.getAttribute("href");

      // Ignora links vazios, âncoras (#) ou links para a própria página atual
      if (!destino || destino.startsWith("#") || link.href === window.location.href) {
        return;
      }

      // Impede a troca brusca imediata
      evento.preventDefault();

      // Remove a classe para iniciar o fade-out
      document.body.classList.remove("pagina-visivel");

      // Aguarda o tempo da animação (400ms) e muda de página
      setTimeout(() => {
        window.location.href = destino;
      }, 400);
    });
  });
});

// Garante que a página reapareça se o usuário usar o botão "Voltar" do navegador
window.addEventListener("pageshow", (evento) => {
  if (evento.persisted) {
    document.body.classList.add("pagina-visivel");
  }
});
