$(document).ready(function () {
    $(".register-container").fadeIn(1200);

    $("#btnCadastrar").click(function () {
        let nome = $("#nome").val();
        let email = $("#email").val();
        let senha = $("#senha").val();
        let confirmarSenha = $("#confirmarSenha").val();

          // novos campos 
          let telefone = $("#telefone").val();
          let dataNascimento = $("#dataNascimento").val();
          let estado = $("#estado").val();
          let genero = $("input[name='genero']:checked").val(); 

        // Esconde mensagem antiga
        $("#mensagem").hide();

        // Validação campos vazios
        if (
            (
                nome === "" ||
                email === "" ||
                senha === "" ||
                confirmarSenha === "" ||
                telefone === "" ||
                dataNascimento === "" ||
                estado === "" ||
                !genero
                
            )
        ) {

            $("#mensagem")
                .removeClass("sucesso")
                .addClass("erro")
                .text("Preencha todos os campos!")
                .fadeIn(500);

            // Animação (tremer igual login)
            $(".register-container")
                .animate({marginLeft: "-10px"}, 100)
                .animate({marginLeft: "10px"}, 100)
                .animate({marginLeft: "-10px"}, 100)
                .animate({marginLeft: "10px"}, 100)
                .animate({marginLeft: "0px"}, 100);

        }
        // Validação senha diferente
        else if (senha !== confirmarSenha) {

            $("#mensagem")
                .removeClass("sucesso")
                .addClass("erro")
                .text("As senhas não coincidem!")
                .fadeIn(500);

        }
        // Sucesso
        else {

            $("#mensagem")
                .removeClass("erro")
                .addClass("sucesso")
                .text("Cadastro realizado com sucesso!")
                .fadeIn(500);

            $("#btnCadastrar")
                .text("Cadastrando...")
                .slideUp(200)
                .slideDown(200);

        }
    });

    $("#btnVoltarLogin").click(function () {
        window.location.href = "../login/login.html";
    });

});