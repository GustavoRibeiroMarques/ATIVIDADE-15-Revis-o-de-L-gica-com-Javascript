
let vetorInicial = [];
let vetorPares = [];
let vetorImpares = [];

for (let i = 0; i < 10; i++) {
    let numero = parseInt(prompt(`Digite o ${i + 1}º número inteiro:`));
    
    
    if (isNaN(numero)) {
        alert("Por favor, digite um número inteiro válido.");
        i--;
        continue;
    }
    
    vetorInicial.push(numero);
}


for (let i = 0; i < vetorInicial.length; i++) {
    let num = vetorInicial[i];
    
    if (num % 2 === 0) {
        vetorPares.push(num); 
    } else {
        vetorImpares.push(num);
    }
}


console.log("Vetor Inicial (Todos):", vetorInicial);
console.log("Vetor de Pares:", vetorPares);
console.log("Vetor de Ímpares:", vetorImpares);

alert("Distribuição concluída! Abra o console do navegador (F12) para visualizar os três vetores.");