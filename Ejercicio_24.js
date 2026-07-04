function calcularPrestamo(montoPrestamo) {
    let interesAnual = montoPrestamo * 0.05;
    let interesTrimestre = interesAnual / 4;
    let interesMes = interesAnual / 12;
    let totalPagar = montoPrestamo + (interesAnual * 5);

    console.log("Interés de un año: " + interesAnual);
    console.log("Interés del tercer trimestre: " + interesTrimestre);
    console.log("Interés del primer mes: " + interesMes);
    console.log("Total a pagar en 5 años: " + totalPagar);
}

calcularPrestamo(15000000);