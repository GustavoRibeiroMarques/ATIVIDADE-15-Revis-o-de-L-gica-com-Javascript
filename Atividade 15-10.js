function calcularMediaPonderada(n1, n2, p1, p2){

media = (n1 + n2 + p1 +p2) / 4
return media;
}
const  n1 = Number(prompt("Digite a primeira nota"));
const n2 = Number(prompt("Digite a segunda nota"));
const p1 = Number(prompt("Digite o primeiro peso"));
const p2 = Number(prompt("Digite o segundo peso"));
console.log(calcularMediaPonderada(n1, n2, p1, p2))