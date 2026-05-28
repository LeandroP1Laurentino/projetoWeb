const ladoDireito = document.getElementById("lado-direito");
const ladoEsquerdo = document.getElementById("lado-esquerdo");

const mostrarCadastro = document.getElementById("mostrarCadastro");
const mostrarLogin = document.getElementById("mostrarLogin");


// ESCONDE CADASTRO NO INÍCIO
ladoEsquerdo.style.display = "none";


// MOSTRAR CADASTRO
mostrarCadastro.addEventListener("click", function(event){

    event.preventDefault();

    ladoDireito.style.display = "none";
    ladoEsquerdo.style.display = "block";

});


// MOSTRAR LOGIN
mostrarLogin.addEventListener("click", function(event){

    event.preventDefault();

    ladoEsquerdo.style.display = "none";
    ladoDireito.style.display = "block";

});


const btnCadastro = document.getElementById("btnCadastro");

btnCadastro.addEventListener("click", function(event){

    event.preventDefault();

    const nome = document.getElementById("nome").value;

    const senha = document.getElementById("senha").value;

    const telefone = document.getElementById("telefone").value;


    const usuario = {
        nome: nome,
        senha: senha,
        telefone: telefone
    };


    localStorage.setItem("usuario", JSON.stringify(usuario));

    alert("Usuário cadastrado!");

});

 // LÓGICA PARA FORMATAÇÃO DO TEXTO 'TELEFONE'
const telefoneInput = document.getElementById("telefone");

telefoneInput.addEventListener("input", function(){

    let valor = telefoneInput.value;

    valor = valor.replace(/\D/g, "");

    valor = valor.replace(/^(\d{2})(\d)/g, "($1) $2");

    valor = valor.replace(/(\d{5})(\d)/, "$1-$2");

    telefoneInput.value = valor;

});


/* lógica para comparar senha e usuario E Permitir o acesso ao Site*/

const btnLogin = document.getElementById("btnLogin");


btnLogin.addEventListener("click", function(event){

    event.preventDefault();

    const loginNome = document.getElementById("loginNome").value;

    const loginSenha = document.getElementById("loginSenha").value;


    const usuarioSalvo = JSON.parse(localStorage.getItem("usuario"));


   if(
    usuarioSalvo &&
    loginNome === usuarioSalvo.nome &&
    loginSenha === usuarioSalvo.senha
){

    localStorage.setItem("logado","true");

    alert("Login realizado com sucesso!"); 
    
    setTimeout(() => {
        window.location.href="../agendamento/agendamento.html";
    }, 750);   
    

    } else {

        alert("Nome ou senha incorretos!");

    }

});