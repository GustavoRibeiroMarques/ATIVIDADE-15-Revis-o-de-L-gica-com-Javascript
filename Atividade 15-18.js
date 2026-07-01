let vetorA = [];
let vetorB = [];
let vetorC = []; 

for (let i = 0; i < 5; i++) {
    let numero = parseInt(prompt(`Vetor A - Digite o ${i + 1}º número inteiro:`));
    vetorA.push(numero);
}

for (let i = 0; i < 5; i++) {
    let numero = parseInt(prompt(`Vetor B - Digite o ${i + 1}º número inteiro:`));
    vetorB.push(numero);
}
for (let i = 0; i < 5; i++) {
    vetorC[2 * i] = vetorA[i];    
    vetorC[2 * i + 1] = vetorB[i];

  
}


console.log("Vetor A:", vetorA);
console.log("Vetor B:", vetorB);
console.log("Vetor C (Intercalado):", vetorC);

alert("Vetor C gerado com sucesso!\n\nResultado: [" + vetorC.join(", ") + "]");