// BOTÃO TEMA

const temaBtn = document.getElementById("temaBtn");

temaBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

});


// FORMULÁRIO

const formulario = document.getElementById("formContato");

formulario.addEventListener("submit", function(event){

    // Evita recarregar a página
    event.preventDefault();

    // Pegando valores
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const mensagem = document.getElementById("mensagem").value;

    // Mensagem de status
    const status = document.getElementById("mensagemStatus");

    // Verificação
    if(nome === "" || email === "" || mensagem === ""){

        status.innerHTML = "Preencha todos os campos!";
        status.style.color = "red";

        return;
    }

    // Validação simples de email
    if(!email.includes("@")){

        status.innerHTML = "Digite um e-mail válido!";
        status.style.color = "red";

        return;
    }

    // Sucesso
    status.innerHTML = "Mensagem enviada com sucesso!";
    status.style.color = "green";

    // Limpar formulário
    formulario.reset();

});