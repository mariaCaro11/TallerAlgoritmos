function operacionesAritmeticas(numero1,numero2) {
    let resultadoSuma = numero1 + numero2;
    let resultadoResta = numero1 - numero2;
    let resultadoMultiplicacion = numero1 * numero2;
    let resultadoDivision = parseInt(numero1 / numero2);
    
    return [resultadoSuma, resultadoResta, resultadoMultiplicacion, resultadoDivision];

}

console.log(operacionesAritmeticas(10, 5));