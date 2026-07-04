function calcularPagoConductor(totalRecaudado) {
    let pagoConductor = totalRecaudado * 0.19;

    return pagoConductor;
}

console.log("El conductor recibe: " + calcularPagoConductor(800000));