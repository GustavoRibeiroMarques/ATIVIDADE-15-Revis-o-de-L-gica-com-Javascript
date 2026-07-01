
let matrizA = Array(2).fill(null).map(() => Array(3));


alert("Vamos preencher a Matriz A (2 linhas e 3 colunas):");
for (let l = 0; l < 2; l++) {
    for (let c = 0; c < 3; c++) {
        let valor = parseInt(prompt(`Matriz A - Digite o valor para [Linha ${l}, Coluna ${c}]:`));
        
        if (isNaN(valor)) {
            alert("Por favor, insira um número inteiro válido.");
            c--;
            continue;
        }
        matrizA[l][c] = valor; 
    }
}


let matrizB = Array(3).fill(null).map(() => Array(2));


for (let l = 0; l < 2; l++) {
    for (let c = 0; c < 3; c++) {
       
        matrizB[c][l] = matrizA[l][c];
    }
}


console.log("--- MATRIZ ORIGINAL A (2x3) ---");
console.table(matrizA);

console.log("--- MATRIZ TRANSPOSTA B (3x2) ---");
console.table(matrizB);

alert("Matriz Transposta gerada com sucesso! Abra o console do navegador (F12) para visualizá-las em formato de tabela.");