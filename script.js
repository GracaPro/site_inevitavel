
// Selecionar os elementos HTML

const menuToggle = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");

// Abrir e fechar o menu

menuToggle.addEventListener("click", function () {

    const menuAberto = navbar.classList.toggle("is-open");

    menuToggle.setAttribute(
        "aria-expanded",
        menuAberto
    );

    menuToggle.setAttribute(
        "aria-label",
        menuAberto ? "Fechar menu" : "Abrir menu"
    );

});

// Fechar menu ao clicar num link

const links = navbar.querySelectorAll("a");

links.forEach(function (link) {

    link.addEventListener("click", function () {

        navbar.classList.remove("is-open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Abrir menu"
        );

    });

});

// Fechar menu com a tecla Escape

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        navbar.classList.remove("is-open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Abrir menu"
        );

    }

});


//.....................................................................
// SELECCIONAR O FORMULÁRIO
const formulario = document.querySelector("#formContacto");

// SELECCIONAR A MENSAGEM DE SUCESSO
const mensagem = document.querySelector("#mensagemSucesso");

// DETECTAR O ENVIO DO FORMULÁRIO
formulario.addEventListener("submit", function(event) {

    // IMPEDIR O ENVIO PADRÃO
    event.preventDefault();

    // RECOLHER OS DADOS
    const nome = document.querySelector("#nome").value.trim();
    const email = document.querySelector("#email").value.trim();
    const assunto = document.querySelector("#assunto").value.trim();
    const texto = document.querySelector("#mensagem").value.trim();

    // VERIFICAR OS CAMPOS
    if (!nome || !email || !assunto || !texto) {

        mensagem.textContent = "Por favor, preencha todos os campos.";
        mensagem.style.color = "red";

        return;
    }

    // APRESENTAR A CONFIRMAÇÃO
    mensagem.textContent =
        "Obrigado, " + nome + 
        "! A Empresa INEVITÁVEL agradece o seu contacto.";

    mensagem.style.color = "green";

    // LIMPAR O FORMULÁRIO
    formulario.reset();

});
//.....................................................................


 // Fechar menu ao pressionar ESC
    document.addEventListener("keydown", function(event) {

        if (event.key === "Escape") {

            navbar.classList.remove("is-open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute("aria-label", "Abrir menu");

        }

    });


/* ANIMAÇÕES AO FAZER SCROLL */

const elementos = document.querySelectorAll(".revelar");

const observador = new IntersectionObserver(function(entradas) {

    entradas.forEach(function(entrada) {

        if (entrada.isIntersecting) {

            entrada.target.classList.add("visivel");

            observador.unobserve(entrada.target);

        }

    });

}, {
    threshold: 0.15
});

elementos.forEach(function(elemento) {

    observador.observe(elemento);

});
