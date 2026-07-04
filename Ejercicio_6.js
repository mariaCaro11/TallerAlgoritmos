function calcularFactura(valorCompra) {
    let descuento = valorCompra * 0.10;
    let subtotal = valorCompra - descuento;
    let iva = subtotal * 0.19;
    let totalFactura = subtotal + iva;

    console.log("Valor del IVA: " + iva);
    console.log("Valor total de la factura: " + totalFactura);
}

calcularFactura(200000);