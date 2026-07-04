function calcularFactura( precio1, cantidad, precio2, cantidad2, precio3, cantidad3, precio4, cantidad4) {
    let total1 = precio1 * cantidad;
    let total2 = precio2 * cantidad2;
    let total3 = precio3 * cantidad3;
    let total4 = precio4 * cantidad4;
    let subtotal = total1 + total2 + total3 + total4;
    let iva = subtotal * 0.19;
    let totalFactura = subtotal + iva;

    console.log("iva: " + iva);
    console.log("Total factura: " + totalFactura);
}

calcularFactura(35000, 2, 45000, 3, 31500, 1, 10000, 4);