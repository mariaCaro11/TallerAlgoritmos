function calcularPorcentaje(hombres, mujeres) {
    let totalEstudiantes = hombres + mujeres;
    let porcentajeHombres = (hombres / totalEstudiantes) * 100;
    let porcentajeMujeres = (mujeres / totalEstudiantes) * 100;

    console.log("Porcentaje de hombres: " + porcentajeHombres + "%");
    console.log("Porcentaje de mujeres: " + porcentajeMujeres + "%");
}

calcularPorcentaje(18, 12);