let entrada = prompt("Digite um ano qualquer :");
let ano = Number(entrada);

if ((ano % 4 === 0 && ano % 100 !== 0) || (ano % 400 === 0)) {
    console.log(`O ano de ${ano} é bissexto.`);
    alert(`O ano de ${ano} é bissexto.`);
} else {
    console.log(`O ano de ${ano} não é bissexto.`);
    alert(`O ano de ${ano} não é bissexto`);
}