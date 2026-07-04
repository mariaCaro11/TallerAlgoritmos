function calcularCuotas(valorMatricula) {
    let primeraCuota = valorMatricula * 0.40;
    let segundaCuota = valorMatricula * 0.25;
    let terceraCuota = valorMatricula * 0.20;
    let cuartaCuota = valorMatricula * 0.15;

    console.log("Primera cuota: " + primeraCuota);
    console.log("Segunda cuota: " + segundaCuota);
    console.log("Tercera cuota: " + terceraCuota);
    console.log("Cuarta cuota: " + cuartaCuota);
}

calcularCuotas(5895000);