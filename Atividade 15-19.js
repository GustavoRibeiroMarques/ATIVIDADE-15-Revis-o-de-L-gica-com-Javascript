
function contarPositivosMaioresQue50(vetor) {
    let contador = 0;

    for (let i = 0; i < vetor.length; i++) {
        
        if (vetor[i] > 0 && vetor[i] > 50) {
            contador++;
        }
    }

    return contador; 
}


let meusNumeros = [];

for (let i = 0; i < 7; i++) {
    let numero = parseInt(prompt(`Digite o ${i + 1}º número inteiro:`));
    
    
    if (isNaN(numero)) {
        alert("Por favor, digite um número inteiro válido.");
        i--;
        continue;
    }
    
    meusNumeros.push(numero);
}


let resultado = contarPositivosMaioresQue50(meusNumeros);


console.log("Vetor digitado:", meusNumeros);
console.log(`Quantidade de positivos maiores que 50: ${resultado}`);

alert(`Análise concluída!\n\nNo vetor [${meusNumeros.join(", ")}], existem ${resultado} números positivos e maiores que 50.`);