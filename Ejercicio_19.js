function calcularPromedio(nombre, programa, ficha, nota1, nota2, nota3, nota4, nota5) {
    let promedio = (nota1 + nota2 + nota3 + nota4 + nota5) / 5;

    console.log("Nombre: " + nombre);
    console.log("Programa: " + programa);
    console.log("Ficha: " + ficha);
    console.log("Promedio final: " + promedio);
}

calcularPromedio("Carolina", "Análisis y Desarrollo de Software", 3489088, 4.5, 3.8, 4.2, 5.0, 4.0);