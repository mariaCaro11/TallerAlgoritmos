function calcularSegundos(horas, minutos, segundos) {
    let totalHoras = horas * 3600;
    let totalMinutos = minutos * 60;
    let totalSegundos = totalHoras + totalMinutos + segundos;

    return totalSegundos;
}

console.log(calcularSegundos(2, 30, 15));