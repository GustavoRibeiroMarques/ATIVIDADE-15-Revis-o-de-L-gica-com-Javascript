
const TAXA_DOLAR = 5.20; 
const TAXA_EURO = 5.85;

let opcao;

do {
    
    opcao = prompt("--- Menu de Conversão ---\n1 - Converter Dólar\n2 - Converter Euro\n3 - Sair\n\nEscolha uma opção:");

    
    opcao = Number(opcao);

    switch (opcao) {
        case 1:
            let valorReaisDolar = parseFloat(prompt("Digite o valor em Reais (R$):"));
            if (!isNaN(valorReaisDolar)) {
                let conversaoDolar = valorReaisDolar / TAXA_DOLAR;
                alert(`Resultado: R$ ${valorReaisDolar.toFixed(2)} equivalem a US$ ${conversaoDolar.toFixed(2)}`);
            } else {
                alert("Valor inválido.");
            }
            break;

        case 2:
            let valorReaisEuro = Number(prompt("Digite o valor em Reais (R$):"));
            if (!isNaN(valorReaisEuro)) {
                let conversaoEuro = valorReaisEuro / TAXA_EURO;
                alert(`Resultado: R$ ${valorReaisEuro.toFixed(2)} equivalem a € ${conversaoEuro.toFixed(2)}`);
            } else {
                alert("Valor inválido.");
            }
            break;

        case 3:
            alert("Encerrando o programa. Até logo!");
            break;

        default:
            alert("Opção inválida. Por favor, escolha 1, 2 ou 3.");
            break;
    }

} while (opcao !== 3);