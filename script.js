let Nome = document.getElementById("Nome");
let Senha = document.getElementById("Senha");

function enviar(){
  alert("Verificando");
  
  if ((Nome.value === "") || (Senha.value === "")){
    alert("Preencha as caixas de texto acima!!");
  } else {
    document.getElementById("Tabela").style.display = "none";
    document.getElementById("Texto").style.display = "none";
  }
}