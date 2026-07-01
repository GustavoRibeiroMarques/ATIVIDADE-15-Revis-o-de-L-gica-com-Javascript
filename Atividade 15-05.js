let A = Number(prompt(" Digite o valor do primeiro lado:"));
let B = Number(prompt(" Digite o valor do segundo lado :"));
let C = Number(prompt(" Digite o valor do terceiro lado :"));
    if( (A === B) && (B === C) && (A ===C )){ 
    console.log( "Equilátero" ); 
    alert( "Equilátero" );}
    else if ((A === B) || (B === C) || (A === C)){ 
    console.log( "Isósceles"); 
    alert( "Isósceles");}
        else{ 
        console.log("Escaleno"); 
        alert("Escaleno");
        }
        