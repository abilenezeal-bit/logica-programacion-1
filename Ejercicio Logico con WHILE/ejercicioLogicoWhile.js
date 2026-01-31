alert("Programa que ordena 3 numeros de mayor a menor y de menor a mayor");

let numeros = [];


while (numeros.length < 3) {
    
    let entrada = Number(prompt(`Ingresa el número ${numeros.length + 1}:`));

   
    if (!isNaN(entrada)) {
        numeros.push(entrada);
    } else {
        alert("Dato no válido. Por favor, introduce solo números.");
    }
}


if (numeros[0] === numeros[1] && numeros[1] === numeros[2]) {
    console.log("Los números son iguales: " + numeros.join(", "));
} else {
    let mayorAMenor = [...numeros].sort((a, b) => b - a);
    let menorAMayor = [...numeros].sort((a, b) => a - b);

    console.log("De mayor a menor:", mayorAMenor.join(", "));
    console.log("De menor a mayor:", menorAMayor.join(", "));
}

alert("Revise la consolo la visualizar el resultado")