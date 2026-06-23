// ============================================================
// script.js — Clase 11: HTTP y Persistencia de Datos
// ============================================================

console.log("Clase 11 - HTTP y Persistencia de Datos cargado");


// ============================================================
// § 3 · DEMO: Cargar usuarios desde la API (lista)
// ============================================================

var btnCargarUsuarios = document.getElementById("btnCargarUsuarios");
var estadoUsuarios = document.getElementById("estadoUsuarios");
var listaUsuarios = document.getElementById("listaUsuarios");

btnCargarUsuarios.addEventListener("click", function() {
  estadoUsuarios.textContent = "Cargando usuarios...";
  listaUsuarios.innerHTML = "";

  fetch("https://jsonplaceholder.typicode.com/users")
    .then(function(respuesta) {
      if (!respuesta.ok) {
        throw new Error("No se pudieron obtener los usuarios");
      }
      return respuesta.json();
    })
    .then(function(usuarios) {
      estadoUsuarios.textContent = "Usuarios cargados correctamente (" + usuarios.length + ")";

      for (var i = 0; i < usuarios.length; i++) {
        var item = document.createElement("li");
        item.textContent = usuarios[i].name + " — " + usuarios[i].email;
        listaUsuarios.appendChild(item);
      }
    })
    .catch(function(error) {
      estadoUsuarios.textContent = "Ocurrió un error al cargar los usuarios";
      console.log(error);
    });
});


// ============================================================
// § 4 · DEMO: async/await
// ============================================================

var btnAsyncAwait = document.getElementById("btnAsyncAwait");
var estadoAsync = document.getElementById("estadoAsync");
var listaAsync = document.getElementById("listaAsync");

btnAsyncAwait.addEventListener("click", function() {
  cargarUsuariosAsync();
});

async function cargarUsuariosAsync() {
  estadoAsync.textContent = "Cargando usuarios...";
  listaAsync.innerHTML = "";

  try {
    var respuesta = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!respuesta.ok) {
      throw new Error("No se pudieron obtener los usuarios");
    }

    var usuarios = await respuesta.json();

    estadoAsync.textContent = "Usuarios cargados con async/await (" + usuarios.length + ")";

    for (var i = 0; i < usuarios.length; i++) {
      var item = document.createElement("li");
      item.textContent = usuarios[i].name + " — " + usuarios[i].email;
      listaAsync.appendChild(item);
    }
  } catch (error) {
    estadoAsync.textContent = "Ocurrió un error al cargar los usuarios";
    console.log(error);
  }
}


// ============================================================
// § 5 · DEMO: Tarjetas con datos anidados
// ============================================================

var btnTarjetas = document.getElementById("btnTarjetas");
var estadoTarjetas = document.getElementById("estadoTarjetas");
var contenedorTarjetas = document.getElementById("contenedorTarjetas");

btnTarjetas.addEventListener("click", function() {
  estadoTarjetas.textContent = "Cargando...";
  contenedorTarjetas.innerHTML = "";

  // fetch() devuelve una Promise — aún no tiene el valor, es una promesa pendiente
  var promesa = fetch("https://jsonplaceholder.typicode.com/users");
  console.log("PROMESA:", promesa);

  promesa
    .then(function(respuesta) {
      // La Promise se resolvió: recibimos el objeto Response (metadatos, no los datos aún)
      console.log("PROMESA RESUELTA:", respuesta);
      console.log("status:", respuesta.status, "| ok:", respuesta.ok);

      if (!respuesta.ok) {
        throw new Error("Error al obtener los datos");
      }

      // respuesta.json() también devuelve una Promise (parsear el cuerpo es async)
      var promesaJson = respuesta.json();
      console.log("PROMESA JSON:", promesaJson);
      return promesaJson;
    })
    .then(function(usuarios) {
      // Segunda Promise resuelta: ahora sí tenemos el array de datos
      console.log("PROMESA JSON RESUELTA USUARIOS:", usuarios);
      estadoTarjetas.textContent = "";

      for (var i = 0; i < usuarios.length; i++) {
        var tarjeta = document.createElement("article");

        var nombre = document.createElement("h2");
        var email = document.createElement("p");
        var ciudad = document.createElement("p");

        nombre.textContent = usuarios[i].name;
        email.textContent = "📧 " + usuarios[i].email;
        ciudad.textContent = "📍 " + usuarios[i].address.city;  // objeto anidado

        tarjeta.appendChild(nombre);
        tarjeta.appendChild(email);
        tarjeta.appendChild(ciudad);
        contenedorTarjetas.appendChild(tarjeta);
      }
    })
    .catch(function(error) {
      estadoTarjetas.textContent = "No se pudieron cargar los usuarios";
      console.log(error);
    });
});


// ============================================================
// § 6 · DEMO: localStorage con datos de la API
// ============================================================

var btnGuardar = document.getElementById("btnGuardar");
var btnLeer = document.getElementById("btnLeer");
var btnLimpiar = document.getElementById("btnLimpiar");
var estadoStorage = document.getElementById("estadoStorage");
var listaStorage = document.getElementById("listaStorage");

// Obtener datos de la API y guardarlos en localStorage
btnGuardar.addEventListener("click", function() {
  estadoStorage.textContent = "Obteniendo datos...";
  listaStorage.innerHTML = "";

  fetch("https://jsonplaceholder.typicode.com/users")
    .then(function(respuesta) {
      return respuesta.json();
    })
    .then(function(usuarios) {
      localStorage.setItem("usuarios", JSON.stringify(usuarios));
      estadoStorage.textContent = "✔ " + usuarios.length + " usuarios guardados en localStorage.";
    })
    .catch(function(error) {
      estadoStorage.textContent = "Error al obtener los datos";
      console.log(error);
    });
});

// Leer desde localStorage y mostrar en pantalla
btnLeer.addEventListener("click", function() {
  listaStorage.innerHTML = "";

  var guardados = localStorage.getItem("usuarios");

  if (guardados === null) {
    estadoStorage.textContent = "No hay datos guardados en localStorage.";
    return;
  }

  var usuarios = JSON.parse(guardados);
  estadoStorage.textContent = "Leyendo desde localStorage (" + usuarios.length + " usuarios):";

  for (var i = 0; i < usuarios.length; i++) {
    var item = document.createElement("li");
    item.textContent = usuarios[i].name + " — " + usuarios[i].email;
    listaStorage.appendChild(item);
  }
});

// Limpiar localStorage
btnLimpiar.addEventListener("click", function() {
  localStorage.removeItem("usuarios");
  listaStorage.innerHTML = "";
  estadoStorage.textContent = "localStorage limpiado.";
});
