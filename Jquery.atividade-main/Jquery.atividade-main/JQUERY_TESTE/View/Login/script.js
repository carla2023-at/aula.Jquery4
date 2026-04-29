$(document).ready(function () {
    // Animação ao carregar a pagina
    $(".login-container").fadeIn(1200);

    // Clique no botão 
    $("#btnLogin").click(function () {
     let email = $("#email").val();
     let senha = $("#senha").val();
     let termos = $("#aceitarTermos").is(":checked");
     let manter = $("#manterLogin").is(":checked");

     // Esconde mensagem antiga 
     $("#mensagem").hide();

     if (email === "" || senha === "") {
        $("#mensagem")
        .removeClass("sucesso")
        .addClass("erro")
        .text("Preencha todos os campos!")
        .fadeIn(500);


    $(".login-container")
        .animate({marginLeft: "-10px"}, 100)
        .animate({marginLeft: "10px"},100)
        .animate({marginLeft: "-10px"},100)
        .animate({marginLeft: "10px"},100)
        .animate({marginLeft: "0px"},100);


    } else if (!termos) { // NOVO BLOCO
        $("#mensagem")
            .removeClass("sucesso")
            .addClass("erro")
            .text("Você precisa aceitar os termos!")
            .fadeIn(500);

        $(".login-container")
            .animate({marginLeft: "-10px"}, 100)
            .animate({marginLeft: "10px"},100)
            .animate({marginLeft: "-10px"},100)
            .animate({marginLeft: "10px"},100)
            .animate({marginLeft: "0px"},100);


    } else {
        $("#mensagem")
          .removeClass("erro")
          .addClass("sucesso")
          .text("login Realizado com sucesso!")
          .fadeIn(500);

        $("#btnLogin")
        .text("Entrando...")
        .slideUp(200)
        .slideDown(200)
    }

 })

})

function navRegistrar() {
     window.location.href = "../Registrar/registrar.html";
}