function classificarIMC(peso, altura) {
    let imc = peso / (altura * altura);
    let classificacao;
    if (imc < 18.5) {
        classificacao = 'Abaixo do peso';
    } else if (imc >= 18.5 && imc <= 24.9) {
        classificacao = 'Peso normal';
    } else if (imc >= 25 && imc <= 29.9) {
        classificacao = 'Sobrepeso';
    } else {
        classificacao = 'Obesidade';
    }

    return `Seu IMC é ${imc.toFixed(2)} e a classificação é: ${classificacao}`;
}
let pesoUsuario = prompt("Digite o seu peso em kg:");
let alturaUsuario = prompt("Digite a sua altura em metros:");
let pesoNum = Number(pesoUsuario);
let alturaNum = Number(alturaUsuario);
let resultado = classificarIMC(pesoNum, alturaNum);
alert(resultado);