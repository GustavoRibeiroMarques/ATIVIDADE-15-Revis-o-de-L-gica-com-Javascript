
let codigosProdutos = [101, 202, 303, 404, 505, 606, 707, 808];

console.log("Vetor Inicial de Produtos:", [...codigosProdutos]);


let codigoParaRemover = parseInt(prompt("Produtos cadastrados:\n" + codigosProdutos.join(", ") + "\n\nDigite o código do produto que deseja remover:"));


let encontrado = false;


for (let i = 0; i < codigosProdutos.length; i++) {
    if (codigosProdutos[i] === codigoParaRemover) {
        codigosProdutos[i] = 0; 
        encontrado = true;
        break; 
    }
}


if (encontrado) {
    alert("Sucesso: Produto removido (valor substituído por 0)!");
    console.log("Vetor Resultante:", codigosProdutos);
} else {
    alert("Erro: O produto informado não existe no sistema.");
}