function calcularSalario(horasTrabajadas, tarifaPorHora) {
let salarioSemanal = horasTrabajadas * tarifaPorHora;
let salarioMensual = salarioSemanal * 4;

return salarioMensual;

}

console.log("El salario mensual sería de: " + calcularSalario(40, 12000));
