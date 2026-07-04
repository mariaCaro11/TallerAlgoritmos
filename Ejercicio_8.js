function calcularGanancia(capital) {
    let ganancia = capital * 0.02;
    let total = capital + ganancia;

    console.log("Ganancia: " + ganancia);
    console.log("Total: " + total);
}

calcularGanancia(25000000);