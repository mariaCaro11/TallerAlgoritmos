function calcularVelocidad(kilometros, horas) {
    let velocidad = (kilometros / horas);
    velocidad = parseInt(velocidad);
    kilometros = parseInt(kilometros);
    horas = parseInt(horas);
    return velocidad;
} 

console.log("La velocidad es: " + calcularVelocidad(500, 1.5) + " km/h");
