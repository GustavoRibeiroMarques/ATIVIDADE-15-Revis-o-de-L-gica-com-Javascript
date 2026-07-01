let num1 = Number(prompt("Digite o primeiro número do intervalo:"));
let num2 = Number(prompt("Digite o segundo número do intervalo:"));

let inicio = Math.min(num1, num2);
let fim = Math.max(num1, num2);

let somaAcumulada = 0;

for (let i = inicio; i <= fim; i++) {
    if (i % 3 === 0 || i % 5 === 0) {
        somaAcumulada += i;
    }
}

alert("A soma acumulada dos múltiplos:" + inicio + " a " + fim + " é: " + somaAcumulada);