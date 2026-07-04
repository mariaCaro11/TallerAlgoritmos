function calcularSalario(sueldoBase, venta1, venta2, venta3) {
    let totalVentas = venta1 + venta2 + venta3;
    let comision = totalVentas * 0.10;
    let totalRecibir = sueldoBase + comision;

    console.log("Comisión: " + comision);
    console.log("Total a recibir: " + totalRecibir);
}

calcularSalario(2000000, 900000, 1000000, 800000);