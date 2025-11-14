function conversion() {
    const valor = document.getElementById("temperatura").value;
    const celsius = Number(valor);

    const gradosF = document.getElementById("resultadoFah");
    const gradosK = document.getElementById("resultadoKel");
    const errorDatos = document.getElementById("error");


    if (isNaN(celsius)) {
        errorDatos.textContent = "Debes ingresar un valor numérico";
        return;

    };

    const kelvin = celsius + 273.15;
    const fahrenheit = (celsius * 9) / 5 + 32;

    // Mostrar resultados
    gradosK.textContent = `Grados Kelvin: ${kelvin}`;
    gradosF.textContent = `Grados Fahrenheit: ${fahrenheit}`;
}

