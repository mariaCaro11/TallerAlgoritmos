function calcularColillaPago(salarioEmpleado, ahorroMensual) {
    let eps = salarioEmpleado * 0.125;
    let pension = salarioEmpleado * 0.16;
    let totalRecibir = salarioEmpleado - eps - pension - ahorroMensual;

    console.log("Salario del empleado: " + salarioEmpleado);
    console.log("Ahorro mensual: " + ahorroMensual);
    console.log("Descuento EPS: " + eps);
    console.log("Descuento Pensión: " + pension);
    console.log("Total a recibir: " + totalRecibir);
}

calcularColillaPago(2500000, 150000);