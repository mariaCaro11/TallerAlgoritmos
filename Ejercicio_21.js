function calcularEdad(nombre, direccion, añoNacimiento) {
    let edad = 2026 - añoNacimiento;

    console.log("Nombre: " + nombre);
    console.log("Dirección: " + direccion);
    console.log("Año de nacimiento: " + añoNacimiento);
    console.log("Edad: " + edad);
}

calcularEdad("Carolina", "Calle 8 # 17b - 156", 1994);