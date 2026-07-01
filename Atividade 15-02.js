let precocusto = Number(prompt("Digite o preço de custo"));
let margemlucro = Number(prompt("Digite a margem de lucro"));
let Lucro = precocusto * (margemlucro / 100);
let Venda = precocusto + Lucro;
console.log(`O valor do lucro é: ${Lucro}`)
alert(`O valor do lucro é: ${Lucro}`)
console.log(`O preço final de venda é: ${Venda}`)
alert(`O preço final de venda é: ${Venda}`)