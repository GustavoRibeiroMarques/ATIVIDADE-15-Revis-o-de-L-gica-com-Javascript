
let matriz = [
    [], 
    [],
    []  
];


for (let linha = 0; linha < 3; linha++) {
    for (let coluna = 0; coluna < 3; coluna++) {
        let valor = parseInt(prompt(`Digite o valor para a posição [Linha ${linha}, Coluna ${coluna}]:`));
        
       
        if (isNaN(valor)) {
            alert("Por favor, insira um número inteiro válido.");
            coluna--; 
            continue;
        }
        
        matriz[linha][coluna] = valor;
    }
}


let maiorValor = matriz[0][0];
let linhaMaior = 0;
let colunaMaior = 0;

for (let linha = 0; linha < 3; linha++) {
    for (let coluna = 0; coluna < 3; coluna++) {
       
        if (matriz[linha][coluna] > maiorValor) {
            maiorValor = matriz[linha][coluna];
            linhaMaior = linha;
            colunaMaior = coluna;
        }
    }
}


console.table(matriz);
console.log(`Maior valor: ${maiorValor} na posição [Linha ${linhaMaior}, Coluna ${colunaMaior}]`);

alert(`Análise concluída!\n\nO maior valor encontrado foi: ${maiorValor}\nCoordenadas: Linha ${linhaMaior}, Coluna ${colunaMaior}`);