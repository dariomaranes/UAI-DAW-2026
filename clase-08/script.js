// ============================================================
// script.js — Clase 08: Introducción a JavaScript
// ============================================================

console.log("JavaScript vinculado correctamente");

// --- Variables y tipos de datos ---
var nombre = "Juan";
var edad = 20;
var estaActivo = true;
var alumnos = ["Ana", "Juan", "María", "Pedro"];
var persona = { nombre: "Carlos", edad: 30 };

console.log(nombre, edad, estaActivo);
console.log(alumnos);
console.log(persona);

// ============================================================
// TIPOS DE DATOS PRIMITIVOS
// ============================================================

// --- String ---
var saludo = "Hola, mundo";
var apellido = 'García';
console.log(saludo);                    // Hola, mundo
console.log(typeof saludo);             // string
console.log(saludo.length);             // 11

// --- Number (entero y decimal) ---
var precio = 99.99;
var cantidad = 5;
console.log(precio);                    // 99.99
console.log(typeof precio);             // number
console.log(typeof cantidad);           // number

// --- Boolean ---
var esMayor = edad >= 18;
console.log(esMayor);                   // true
console.log(typeof esMayor);            // boolean
console.log(10 === "10");               // false — distinto tipo

// --- Undefined ---
var sinAsignar;
console.log(sinAsignar);               // undefined
console.log(typeof sinAsignar);        // undefined

// --- Null ---
var usuarioActual = null;
console.log(usuarioActual);            // null
console.log(typeof usuarioActual);     // object (comportamiento histórico de JS)

// --- NaN (Not a Number) ---
var operacionInvalida = "texto" * 3;
console.log(operacionInvalida);        // NaN
console.log(typeof operacionInvalida); // number
console.log(isNaN(operacionInvalida)); // true

// --- Resumen con typeof ---
console.log("--- typeof por tipo ---");
console.log(typeof "Hola");    // string
console.log(typeof 42);        // number
console.log(typeof 3.14);      // number
console.log(typeof true);      // boolean
console.log(typeof undefined); // undefined
console.log(typeof null);      // object

// --- Operadores aritméticos ---
var suma           = 10 + 5;
var resta          = 10 - 5;
var multiplicacion = 10 * 5;
var division       = 10 / 5;
console.log("Aritmética:", suma, resta, multiplicacion, division);

// --- Ejemplo 1: positivo, negativo o cero ---
var numero = 5;
if (numero > 0) {
  console.log("El número es positivo");
} else if (numero < 0) {
  console.log("El número es negativo");
} else {
  console.log("El número es cero");
}

// --- Ejemplo 2: promedio de notas ---
var nota1 = 8;
var nota2 = 7;
var nota3 = 6;
var promedio = (nota1 + nota2 + nota3) / 3;
console.log("El promedio es: " + promedio);
if (promedio >= 6) {
  console.log("El estudiante aprueba");
} else {
  console.log("El estudiante desaprueba");
}

// --- Ejemplo 3: recorrer lista con for ---
for (var i = 0; i < alumnos.length; i++) {
  console.log(alumnos[i]);
}

// --- Ejemplo 4: función ---
function saludar(nombreAlumno) {
  return "Hola, " + nombreAlumno;
}
console.log(saludar(nombre));
