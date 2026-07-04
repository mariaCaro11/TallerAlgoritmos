function calcularVenta(montoVenta, dineroCliente) {
    let iva = montoVenta * 0.19;
    let totalPagar = montoVenta + iva;
    let cambio = dineroCliente - totalPagar;

    console.log("Valor del IVA: " + iva);
    console.log("Total a pagar: " + totalPagar);
    console.log("Cambio: " + cambio);
}

calcularVenta(100000, 150000);