// script.js

// Comienzo tomando el elemento del DOM y asignando los eventos del comienzo
// para generar el carton y mostrarlo en pantalla
document.addEventListener('DOMContentLoaded', () => {
    generarCarton();
    renderizarCarton();

    // Asigno el evento click al boton de Nuevo Carton 
    document.querySelector("#nuevoCarton").addEventListener('click', () => {
        generarCarton();
        renderizarCarton();
    });

    // Asigno el evento click al boton de Verificar Bingo
    document.querySelector('#verificar').addEventListener('click', () => {
        if (verificarBingo()) {
            alert('¡Bingo! Has ganado.');   // Muestra un msj de felicitaciones
        } else {
            alert('No hay Bingo. Sigue intentando.');   // Muestra un msj de no bingo
        }
    });
});

// Inicializo el carton como un array vacio
let carton = [];

/**
 * Genera un carton de bingo de 5x5 con numeros unicos
 * entre 1 y 75, y la casilla del centro es GRATIS
 * @returns {void} No devuelve nada, solo modifica el array carton
 */
function generarCarton() {
    // Reinicializo el carton para que no se acumulen los numeros
    carton=[];

    // Defino los rangos de numeros para cada columna del carton
    const rangos = [
        { min: 1, max: 15 },   // Columna B
        { min: 16, max: 30 },   // Columna I
        { min: 31, max: 45 },   // Columna N
        { min: 46, max: 60 },   // Columna G
        { min: 61, max: 75 }   // Columna O
    ];


    /**
     * Genera un array de 5 numeros unicos entre min y max
     * @param {number} min - El minimo valor para generar los numeros
     * @param {number} max - El maximo valor para generar los numeros
     * @returns {number[]} Un array de 5 numeros unicos
     */   
    function generarUnicos(min, max) {
        const numeros = [];   // Array para almacenar los numeros unicos
        
        // Genero numeros unicos hasta que el array tenga 5 numeros
        while (numeros.length < 5) {
            // Genero un numero aleatorio entre min y max
            const numero = Math.floor(Math.random() * (max - min + 1)) + min;
            // Si el numero no esta en el array, lo agrego0
            if (!numeros.includes(numero)) {
                numeros.push(numero);
            }
        }
        // Retorna los numeros ordenados de menor a mayor
        return numeros.sort((a, b) => a - b);
    }

    // Genero las columnas del carton usando los rangos definidos y la funcion generarUnicos
    const columnas = rangos.map(rango => generarUnicos(rango.min, rango.max));

    // Transpongo las columnas para obtener las filas del carton
    for (let i = 0; i < 5; i++) {
        carton[i] = [];
        for (let j = 0; j < 5; j++) {
            carton[i][j] = columnas[j][i];
        }
    }
    
    carton[2][2] = "GRATIS";   // Asigno "GRATIS" a la casilla del centro
};

/**
 * Renderiza el carton de bingo en el HTML
 *
 * Itera sobre el array carton y crea un div para cada casilla.
 * Si la casilla es "GRATIS" le agrega la clase "gratis",
 * sino le agrega un listener para que se llame
 * a la funcion marcarNumero cuando se hace click en ella.
 * Luego, agrega el div a la seccion del carton en el HTML.
 */
function renderizarCarton() {
    // Selecciono el div donde se va a renderizar el carton
    const cartonDiv = document.querySelector(".carton");
    cartonDiv.innerHTML = '';   // Limpio el contenido previo
    
    // Itero sobre el array carton para crear las casillas
    for (let i = 0; i < 5; i++) {
        for (let j = 0; j < 5; j++) {
            const casilla = document.createElement('div');
            casilla.classList.add('casilla');

            // Guardo el contenido de la casilla en una variable
            let contenido = carton[i][j];

            // Si el contenido es un numero, lo convierto a string
            casilla.textContent = contenido;
            
            // Si el contenido es "GRATIS", le agrego la clase 'gratis'
            // Si no, le agrego un listener para marcar el numero
            if (contenido === "GRATIS") {
                casilla.classList.add('gratis');
            } else {
                casilla.addEventListener('click', marcarNumero);
            }
            // Agrego la casilla al div del carton
            cartonDiv.appendChild(casilla);
        }
    }
};

/**
 * Marca o desmarca la casilla que se le pasa como parametro.
 * Se utiliza como listener para el evento click en las casillas del carton.
 * @param {Event} event - El evento de click.
 */
function marcarNumero(event){
    event.target.classList.toggle('marcada');
}

function verificarBingo() {
   
}   