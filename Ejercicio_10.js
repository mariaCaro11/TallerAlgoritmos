function calcularPago (valorCompra) {
let descuento = valorCompra * 0.15;
let totalPagar = valorCompra - descuento;

return totalPagar;

}

console.log("Total a pagar: " + calcularPago(500000));
