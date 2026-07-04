function calcularCompra(precioUnitario, cantidad, descuento) {
    let subtotal = precioUnitario * cantidad;
    let valorDescuento = subtotal * (descuento / 100);
    let subtotalConDescuento = subtotal - valorDescuento;
    let iva = subtotalConDescuento * 0.19;
    let precioNeto = subtotalConDescuento + iva;

    console.log("Subtotal: " + subtotalConDescuento);
    console.log("IVA: " + iva);
    console.log("Precio neto: " + precioNeto);
}

calcularCompra(50000, 10, 10);