let senha = prompt("Digite uma senha");
let tentativas = 3;
const senhaCorreta = "segredo123"

while((tentativas >1) && (senha!== senhaCorreta)){
    tentativas--
    if(senha !== senhaCorreta){
        alert(`tentativas restantes: ${tentativas}.`);
        senha = prompt("Digite a senha");
    }}
    if(senha === senhaCorreta){
        console.log("Acesso Permitido");
        alert(`Acesso Permitido`)
    }
    else{
        console.log("Acesso Negado");}
        alert(`Acesso Negado`);
       