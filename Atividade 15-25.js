
const inventarioEmpresa = [
    { nome: "Notebook", filial1: 15, filial2: 23 },
    { nome: "Smartphone", filial1: 40, filial2: 18 },
    { nome: "Teclado Mecânico", filial1: 12, filial2: 35 },
    { nome: "Monitor Gamer", filial1: 9, filial2: 14 }
];


function consolidarInventario(listaInventario) {
    console.log("--- INVENTÁRIO CONSOLIDADO ---");
    
   
    for (let i = 0; i < listaInventario.length; i++) {
        let produto = listaInventario[i];
        

        let totalEstoque = produto.filial1 + produto.filial2;
        
        
        console.log(`Produto: ${produto.nome.padEnd(18)} | Total em Estoque: ${totalEstoque} unidades (F1: ${produto.filial1} + F2: ${produto.filial2})`);
    }
}


consolidarInventario(inventarioEmpresa);
alert("Inventário calculado com sucesso! Abra o console do navegador (F12) para ver o relatório.");