const logado = localStorage.getItem("logado");

console.log(logado);

if(logado !== "true"){

    alert("Você precisa estar logado!");

    window.location.href = "../cadastro/cadastro.html";

}