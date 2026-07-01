
let matriz = [[], [], [], []];


for (let linha = 0; linha < 4; linha++) {
    for (let coluna = 0; coluna < 4; coluna++) {
        let valor = parseInt(prompt(`Digite o valor para a posição [Linha ${linha}, Coluna ${coluna}]:`));
        
        if (isNaN(valor)) {
            alert("Por favor, digite um número válido.");
            coluna--;
            continue;
        }
        
        matriz[linha][coluna] = valor;
    }
}


let somaSegundaColuna = 0;
const INDICE_SEGUNDA_COLUNA = 1;

for (let linha = 0; linha < 4; linha++) {

    somaSegundaColuna += matriz[linha][INDICE_SEGUNDA_COLUNA];
}


console.table(matriz); 
console.log(`Soma da segunda coluna (índice 1): ${somaSegundaColuna}`);

alert(`Cálculo concluído!\n\nA soma dos elementos da segunda coluna (índice 1) é: ${somaSegundaColuna}`);