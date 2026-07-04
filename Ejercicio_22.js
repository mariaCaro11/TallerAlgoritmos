function calcularTiempoLlenado(balde1, balde2, balde3) {
    let tiempoPorLitro = 1.5;

    let tiempoBalde1 = balde1 * tiempoPorLitro;
    let tiempoBalde2 = balde2 * tiempoPorLitro;
    let tiempoBalde3 = balde3 * tiempoPorLitro;

    console.log("Tiempo balde 1: " + tiempoBalde1 + " horas");
    console.log("Tiempo balde 2: " + tiempoBalde2 + " horas");
    console.log("Tiempo balde 3: " + tiempoBalde3 + " horas");
}

calcularTiempoLlenado(5, 3, 1);