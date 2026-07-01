
let notasEquipes = [[], [], [], []];
let medias = []; 


for (let e = 0; e < 4; e++) {
    alert(`Vamos cadastrar as notas da Equipe ${e + 1}`);
    for (let t = 0; t < 3; t++) {
        let nota = parseFloat(prompt(`Digite a nota da Equipe ${e + 1} no ${t + 1}º trimestre:`));
        
        
        if (isNaN(nota)) {
            alert("Por favor, insira uma nota numérica válida.");
            t--;
            continue;
        }
        notasEquipes[e][t] = nota;
    }
}


for (let e = 0; e < 4; e++) {
    let somaEquipe = 0;
    
    for (let t = 0; t < 3; t++) {
        somaEquipe += notasEquipes[e][t];
    }
    

    medias[e] = somaEquipe / 3;
}


console.log("--- RELATÓRIO DE DESEMPENHO DAS EQUIPES ---");
console.table(notasEquipes); 

for (let e = 0; e < medias.length; e++) {
    console.log(`Equipe ${e + 1} | Média Final: ${medias[e].toFixed(2)}`);
}

alert("Relatório gerado! Abra o console do navegador (F12) para ver a tabela de notas e o ranking de médias.");