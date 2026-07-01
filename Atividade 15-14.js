
let vetor = [];

for (let i = 0; i < 10; i++) {
    let numero = parseInt(prompt(`Digite o ${i + 1}º número inteiro:`));
    
   
    if (isNaN(numero)) {
        alert("Por favor, digite um número inteiro válido.");
        i--;
        continue;
    }
    vetor.push(numero);
}


console.log("Vetor original:", [...vetor]);


let inicio = 0;
let fim = vetor.length - 1;

while (inicio < fim) {
   
    [vetor[inicio], vetor[fim]] = [vetor[fim], vetor[inicio]];
    
    
    inicio++;
    fim--;
}


alert("Vetor invertido com sucesso! Olhe o console do navegador para ver o resultado.");
console.log("Vetor invertido:", vetor);