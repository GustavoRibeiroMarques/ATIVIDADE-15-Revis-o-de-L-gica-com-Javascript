
let notas = [];
let soma = 0;

for (let i = 0; i < 8; i++) {
    let nota = parseFloat(prompt(`Digite a nota do aluno ${i + 1}:`));
    
    if (isNaN(nota)) {
        alert("Por favor, digite uma nota válida.");
        i--;
        continue;
    }
    
    notas.push(nota);
    soma += nota; 
}


let mediaTurma = soma / notas.length;
console.log(`Média da turma: ${mediaTurma.toFixed(2)}`);

console.log("\n--- Notas abaixo da média ---");


for (let i = 0; i < notas.length; i++) {
    if (notas[i] < mediaTurma) {
        
        console.log(`Nota: ${notas[i].toFixed(1)} | Índice no vetor: ${i}`);
    }
}

alert("Cálculo concluído! Abra o console do navegador (F12) para ver os resultados detalhados.");