let pantalla = document.getElementById('pantalla');
let operacion = '';

function agregar(valor) {
    if (pantalla.textContent === '0' && valor !== '.') {
        pantalla.textContent = valor;
    } else {
        pantalla.textContent += valor;
    }
    operacion = pantalla.textContent;
}

function limpiar() {
    pantalla.textContent = '0';
    operacion = '';
}

function borrar() {
    if (pantalla.textContent.length === 1) {
        pantalla.textContent = '0';
    } else {
        pantalla.textContent = pantalla.textContent.slice(0, -1);
    }
    operacion = pantalla.textContent;
}

function calcular() {
    try {
        // Reemplaza × por * para la evaluación
        const expresion = operacion.replace(/×/g, '*');
        pantalla.textContent = eval(expresion);
        operacion = pantalla.textContent;
    } catch (e) {
        pantalla.textContent = 'Error';
        operacion = '';
    }
}