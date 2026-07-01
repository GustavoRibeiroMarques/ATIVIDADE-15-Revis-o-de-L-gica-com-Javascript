
let numero = Number(prompt("Digite um número inteiro:"));


if (numero % 2 === 0) {
   
    let triplo = numero * 3;
    console.log(`O número é par. O seu triplo é: ${triplo}`);
    alert(`O número é par. O seu triplo é: ${triplo}`);
} else {
   
    let quadrado = numero * numero;
    console.log(`O número é ímpar. O seu quadrado é: ${quadrado}`);
    alert(`O número é ímpar. O seu quadrado é: ${quadrado}`);
}