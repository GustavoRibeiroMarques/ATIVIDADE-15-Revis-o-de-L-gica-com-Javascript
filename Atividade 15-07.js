
let base = Number(prompt("Digite a base (número real):"));
let expoente = Number(prompt("Digite o expoente (inteiro positivo):"));


let resultado = 1;


for (let i = 0; i < expoente; i++) {
    resultado = resultado * base;
}


alert("O resultado de " + base + " elevado a " + expoente + " é: " + resultado);