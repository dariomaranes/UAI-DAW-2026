// ============================================================
// script.js — Clase 09: JavaScript - DOM
// ============================================================

console.log("Clase 09 - JavaScript DOM cargado correctamente");

// ============================================================
// § 1 · EL OBJETO document
// ============================================================
console.log("--- § 1 · El objeto document ---");

console.log("document:", document);              // árbol HTML completo
console.dir(document);                           // objeto con propiedades y métodos

console.log("document.title:",    document.title);    // título de la pestaña
console.log("document.URL:",      document.URL);      // URL actual
console.log("document.body:",     document.body);     // nodo <body>
console.log("document.head:",     document.head);     // nodo <head>
console.log("document.children:", document.children); // hijos directos (html)
console.log("document.all:",      document.all);      // TODOS los elementos del documento
console.log("document.links:",    document.links);    // todos los <a>


// ============================================================
// § 2 · NodeList — recorrida con for (no es un array)
// ============================================================
console.log("--- § 2 · NodeList: recorrida con for ---");

var itemsLista = document.querySelectorAll("li");
console.log("NodeList de <li>:", itemsLista);
console.log("  → cantidad:", itemsLista.length);

for (var i = 0; i < itemsLista.length; i++) {
  console.log("  li[" + i + "]:", itemsLista[i]);
}


// ============================================================
// § 3 · ACCEDER A ELEMENTOS DEL DOM
// ============================================================

// --- getElementById ---
console.log("--- § 3 · getElementById ---");
var tituloHeader = document.getElementById("titulo-header");
console.log("tituloHeader:", tituloHeader);           // <h1 id="titulo-header">...
console.log("tituloHeader.innerHTML:", tituloHeader.innerHTML); // Clase 09 - DAW 2026

// --- getElementsByTagName ---
console.log("--- § 3 · getElementsByTagName ---");
var parrafos = document.getElementsByTagName("p");
console.log("parrafos:", parrafos);     // HTMLCollection
console.log("  → cantidad:", parrafos.length);
console.log("  → primer <p>:", parrafos[0]);

// --- getElementsByClassName ---
console.log("--- § 3 · getElementsByClassName ---");
var etiquetasDOM = document.getElementsByClassName("etiq");
console.log("etiquetasDOM:", etiquetasDOM); // HTMLCollection
console.log("  → cantidad:", etiquetasDOM.length);

// --- querySelector ---
console.log("--- § 3 · querySelector ---");
var primerH3 = document.querySelector("h3");
console.log("primerH3:", primerH3);     // primer <h3> del documento
console.log("  → texto:", primerH3.textContent);

var primerH2 = document.querySelector("section h2");
console.log("  primer <h2> dentro de <section>:", primerH2);

// --- querySelectorAll ---
console.log("--- § 3 · querySelectorAll ---");
var seccionesH2 = document.querySelectorAll("section h2");
console.log("seccionesH2:", seccionesH2); // NodeList
console.log("  → cantidad:", seccionesH2.length);

for (var j = 0; j < seccionesH2.length; j++) {
  console.log("  h2[" + j + "]:", seccionesH2[j].textContent);
}


// ============================================================
// § 4 · MODIFICAR CONTENIDO Y ATRIBUTOS
// ============================================================

// --- innerHTML y textContent ---
console.log("--- § 4 · innerHTML y textContent ---");
var elem = document.getElementById("parrafo-demo");
console.log("innerHTML:",   elem.innerHTML);   // Hola <strong>mundo</strong>
console.log("textContent:", elem.textContent); // Hola mundo

// --- getAttribute / setAttribute ---
console.log("--- § 4 · getAttribute / setAttribute ---");
var enlace = document.getElementById("enlace-demo");
console.log("enlace:", enlace); // <a id="enlace-demo" href="https://www.uai.edu.ar">UAI</a>
console.log("href antes:",   enlace.getAttribute("href"));
enlace.setAttribute("target", "_blank");
console.log("target después:", enlace.getAttribute("target"));

// --- style ---
console.log("--- § 4 · style ---");
var cajaDemo = document.getElementById("caja-demo");
cajaDemo.style.backgroundColor = "#1976d2";
cajaDemo.style.color            = "white";
cajaDemo.style.padding          = "12px 16px";
cajaDemo.style.borderRadius     = "8px";
console.log("backgroundColor:", cajaDemo.style.backgroundColor);
console.log("color:",           cajaDemo.style.color);

// --- classList ---
console.log("--- § 4 · classList ---");
var btnDemo = document.getElementById("btn-demo");
console.log("contains('activo') antes:",  btnDemo.classList.contains("activo"));
btnDemo.classList.add("activo");
console.log("contains('activo') después de add:", btnDemo.classList.contains("activo"));
btnDemo.classList.remove("activo");
console.log("contains('activo') después de remove:", btnDemo.classList.contains("activo"));
btnDemo.classList.toggle("activo");
console.log("contains('activo') después de toggle:", btnDemo.classList.contains("activo"));


// ============================================================
// § 5 · CREAR Y ELIMINAR ELEMENTOS
// ============================================================

// --- createElement + createTextNode ---
console.log("--- § 5 · createElement + createTextNode ---");
var parrafoNuevo  = document.createElement("p");
var textoNuevo    = document.createTextNode("Este párrafo fue creado con JavaScript.");
parrafoNuevo.appendChild(textoNuevo);
console.log("parrafoNuevo:", parrafoNuevo);           // <p>Este párrafo fue creado...</p>
console.log("parrafoNuevo.textContent:", parrafoNuevo.textContent); // el texto puro

// --- appendChild ---
console.log("--- § 5 · appendChild ---");
var listaDemo = document.getElementById("lista-demo");
var item1 = document.createElement("li");
item1.textContent = "Item A (appendChild)";
listaDemo.appendChild(item1);
console.log("lista después de appendChild:", listaDemo);

// --- insertBefore ---
console.log("--- § 5 · insertBefore ---");
var item2   = document.createElement("li");
item2.textContent = "Item B (insertBefore — va al principio)";
var primerItem = listaDemo.firstElementChild;
listaDemo.insertBefore(item2, primerItem);
console.log("lista después de insertBefore:", listaDemo);

// --- removeChild ---
console.log("--- § 5 · removeChild ---");
var ultimoItem = listaDemo.lastElementChild;
listaDemo.removeChild(ultimoItem);
console.log("lista después de removeChild:", listaDemo);

// --- replaceChild ---
console.log("--- § 5 · replaceChild ---");
var itemReemplazo = document.createElement("li");
itemReemplazo.textContent = "Item reemplazado (replaceChild)";
var aReemplazar = listaDemo.firstElementChild;
listaDemo.replaceChild(itemReemplazo, aReemplazar);
console.log("lista después de replaceChild:", listaDemo);


// ============================================================
// § 6 · EVENTOS
// ============================================================
console.log("--- § 6 · addEventListener + event object ---");
console.log("(hacé clic en el botón 'Hacer clic' para ver el output)");

var btnDemoEvento = document.getElementById("btn-demo");
btnDemoEvento.addEventListener("click", function(event) {
  console.log("--- click detectado ---");
  console.log("Tipo de evento:", event.type);   // "click"
  console.log("Elemento:", event.target); // el botón
});

// removeEventListener — mousemove activo 3 segundos
function onMouseMove(event) {
  console.log("mousemove → X:", event.clientX, "Y:", event.clientY);
}
document.addEventListener("mousemove", onMouseMove);
setTimeout(function() {
  document.removeEventListener("mousemove", onMouseMove);
  console.log("Listener de mousemove removido (pasaron 3 segundos).");
}, 3000);


// ============================================================
// § 7 · DEMO INTERACTIVA — Lista dinámica
// ============================================================

var campo = document.getElementById("campoTexto");
var btnAgregar = document.getElementById("btnAgregar");
var lista = document.getElementById("miLista");

btnAgregar.addEventListener("click", function() {
  var texto = campo.value.trim();

  if (texto !== "") {
    var item = document.createElement("li");
    item.textContent = texto;

    var btnEliminar = document.createElement("button");
    btnEliminar.textContent = "✕";

    btnEliminar.addEventListener("click", function() {
      lista.removeChild(item);
    });

    item.appendChild(btnEliminar);
    lista.appendChild(item);

    campo.value = "";
    campo.focus();
  }
});

// btnAgregar.onclick = function() {
//   console.log("onclick: botón fue clickeado");
// }

document.addEventListener("DOMContentLoaded", function() {
  setTimeout(function() {
    document.body.style.backgroundColor = "#997575";
    console.log("Background cambiado a color claro después de 3 segundos.");
  }, 3000);
});

//opción 1
campo.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    btnAgregar.click();
  }
});

//opción 2 definir la función por separado
// function onCampoKeyDown(event) {
//   if (event.key === "Enter") {
//     btnAgregar.click();
//   }
// }
// campo.addEventListener("keydown", onCampoKeyDown);

