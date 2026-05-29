document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("form-newsletter");
    const mensagemSucesso = document.getElementById("mensagem-sucesso");

    form.addEventListener("submit", function (e) {
        // Impede o recarregamento padrão da página
        e.preventDefault();

        const emailInserido = document.getElementById("email").value;

        if (emailInserido) {
            // Esconde o formulário e exibe a mensagem de sucesso
            form.style.display = "none";
            mensagemSucesso.classList.remove("hidden");
            
            // Aqui você poderia integrar com serviços de e-mail no futuro
            console.log("E-mail cadastrado com sucesso:", emailInserido);
        }
    });
});
