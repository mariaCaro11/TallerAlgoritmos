function calcularNotaFinal(nota1, nota2, nota3, examenFinal, trabajoFinal) {
    let promedio = (nota1 + nota2 + nota3) / 3;
    let totalPromedio = promedio * 0.55;
    let totalExamen = examenFinal * 0.30;
    let totalTrabajo = trabajoFinal * 0.15;

    return totalPromedio + totalExamen + totalTrabajo;
}

console.log(calcularNotaFinal(4.0, 4.5, 4.5, 4.8, 5.0));