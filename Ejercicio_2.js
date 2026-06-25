var numero1=parseInt(Math.random()*100);
var numero2=parseInt(Math.random()*100);

var resultadoSuma = numero1 + numero2;
var resultadoResta = numero1 - numero2;
var resultadoMultiplicacion = numero1 * numero2;
var resultadoDivision = numero1 / numero2;


console.log("la suma es: " + resultadoSuma)
console.log("la resta es: " + resultadoResta)
console.log("la multiplicacion es: " + resultadoMultiplicacion)
console.log("la division es: " + resultadoDivision)




function operacionesAritmeticas(numero1,numero2) {
    let resultadoSuma = numero1 + numero2;
    let resultadoResta = numero1 - numero2;
    let resultadoMultiplicacion = numero1 * numero2;
    let resultadoDivision = (numero1 / numero2);
    
    return [resultadoSuma, resultadoResta, resultadoMultiplicacion, resultadoDivision];

}

console.log(operacionesAritmeticas(10, 5));

