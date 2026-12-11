// MENU MOBILE
const menuBtn = document.querySelector(".menu-btn");
const menu = document.querySelector(".menu");

if (menuBtn && menu) {
    menuBtn.addEventListener("click", () => {
        menu.classList.toggle("aberto");
    });
}

// CARROSSEL
const slides = document.querySelectorAll(".slide");
const pontos = document.querySelectorAll(".ponto");
const anterior = document.querySelector(".anterior");
const proxima = document.querySelector(".proxima");

let indiceAtual = 0;

function mostrarSlide(indice) {
    if (slides.length === 0) return;

    slides[indiceAtual].classList.remove("ativo");
    pontos[indiceAtual]?.classList.remove("ativo");

    indiceAtual = (indice + slides.length) % slides.length;

    slides[indiceAtual].classList.add("ativo");
    pontos[indiceAtual]?.classList.add("ativo");
}

// AVANÇAR
if (proxima) {
    proxima.addEventListener("click", () => {
        mostrarSlide(indiceAtual + 1);
    });
}

// VOLTAR
if (anterior) {
    anterior.addEventListener("click", () => {
        mostrarSlide(indiceAtual - 1);
    });
}

// CLICAR NOS PONTINHOS
pontos.forEach((ponto, indice) => {
    ponto.addEventListener("click", () => {
        mostrarSlide(indice);
    });
});