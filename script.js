// 1. Suma de tres valores
function sumarValores() {
    const n1 = parseFloat(document.getElementById('num1').value);
    const n2 = parseFloat(document.getElementById('num2').value);
    const n3 = parseFloat(document.getElementById('num3').value);

    if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
        document.getElementById('resultadoSuma').textContent = "Por favor ingrese los tres números.";
        return;
    }

    const suma = n1 + n2 + n3;
    document.getElementById('resultadoSuma').textContent = `La suma de los valores ingresados es: ${suma}`;
}

// 2. Cuadrado de un número
function calcularCuadrado() {
    const num = parseFloat(document.getElementById('numeroCuadrado').value);
    if (isNaN(num)) {
        document.getElementById('resultadoCuadrado').textContent = "Ingrese un número válido.";
        return;
    }
    const cuadrado = num * num;
    document.getElementById('resultadoCuadrado').textContent = `El cuadrado de ${num} es: ${cuadrado}`;
}

// 3. Promedio de calificaciones
function calcularPromedio() {
    const nombre = document.getElementById('nombreEst').value.trim();
    const n1 = parseFloat(document.getElementById('nota1').value);
    const n2 = parseFloat(document.getElementById('nota2').value);
    const n3 = parseFloat(document.getElementById('nota3').value);

    if (!nombre || isNaN(n1) || isNaN(n2) || isNaN(n3)) {
        document.getElementById('resultadoPromedio').textContent = "Ingrese todos los datos correctamente.";
        return;
    }

    const promedio = ((n1 + n2 + n3) / 3).toFixed(2);
    document.getElementById('resultadoPromedio').textContent = `El promedio de ${nombre} es: ${promedio} puntos.`;
}

// 4. Conversión de unidades
function convertirUnidades() {
    const metros = parseFloat(document.getElementById('metros').value);
    if (isNaN(metros)) {
        document.getElementById('resultadoConversion').textContent = "Ingrese una cantidad válida en metros.";
        return;
    }
    const cm = metros * 100;
    const km = metros / 1000;
    document.getElementById('resultadoConversion').textContent =
        `${metros} metros equivalen a ${cm} centímetros y ${km} kilómetros.`;
}

// 5. Comparación de dos valores
function compararValores() {
    const a = parseFloat(document.getElementById('valorA').value);
    const b = parseFloat(document.getElementById('valorB').value);

    if (isNaN(a) || isNaN(b)) {
        document.getElementById('resultadoComparacion').textContent = "Ingrese ambos números.";
        return;
    }

    let mayor, menor, diferencia;
    if (a > b) {
        mayor = a; menor = b;
    } else if (b > a) {
        mayor = b; menor = a;
    } else {
        document.getElementById('resultadoComparacion').textContent = "Ambos números son iguales.";
        return;
    }
    diferencia = Math.abs(a - b);
    document.getElementById('resultadoComparacion').textContent =
        `El número mayor es ${mayor}, el menor es ${menor}, y su diferencia es ${diferencia}.`;
}
