// ============================================================
// script.js — Clase 10: JavaScript - Async & Cliente-Servidor
// ============================================================

console.log("Clase 10 - JavaScript Async cargado correctamente");


// ============================================================
// § 2 · SÍNCRONO vs ASÍNCRONO
// ============================================================
console.log("--- § 2 · Síncrono ---");

console.log("§2 · Síncrono - Primero");
console.log("§2 · Síncrono - Segundo");
console.log("§2 · Síncrono - Tercero");
// Las tres líneas aparecen en orden, una tras otra.

console.log("--- § 2 · Asíncrono con setTimeout ---");

console.log("§2 · Asíncrono - Inicio");

setTimeout(function() {
  console.log("§2 · Asíncrono - Dentro del setTimeout (2000 ms)");
}, 2000);

console.log("§2 · Asíncrono - Fin");
// 'Fin' aparece ANTES que el mensaje del setTimeout.


// ============================================================
// § 3 · EVENT LOOP — setTimeout con 0 ms
// ============================================================
console.log("--- § 3 · Event Loop con setTimeout 0 ms ---");

console.log("§3 · Event Loop - Inicio");

setTimeout(function() {
  console.log("§3 · Event Loop - Timeout con 0 ms (siempre va al final)");
}, 0);

console.log("§3 · Event Loop - Fin");
// Aunque el tiempo sea 0, el callback va a la Callback Queue y
// se ejecuta recién cuando el Call Stack queda vacío.


// ============================================================
// § 4 · setTimeout y setInterval
// ============================================================
console.log("--- § 4 · setTimeout simple ---");

setTimeout(function() {
  console.log("§4 · setTimeout - Ejecutado después de 1500 ms");
}, 1500);

console.log("--- § 4 · setInterval con clearInterval ---");

var contadorIntervalo = 0;

var intervaloEjemplo = setInterval(function() {
  contadorIntervalo = contadorIntervalo + 1;
  console.log("§4 · setInterval - Vuelta número: " + contadorIntervalo);

  if (contadorIntervalo === 3) {
    clearInterval(intervaloEjemplo);
    console.log("§4 · setInterval - Detenido al llegar a: " + contadorIntervalo);
  }
}, 1000);


// ============================================================
// § 5 · CALLBACKS
// ============================================================
console.log("--- § 5 · Callback simple ---");

function saludar(nombre, callback) {
  console.log("§5 · Callback simple - Hola, " + nombre);
  callback();
}

function despedir() {
  console.log("§5 · Callback simple - Fin del saludo");
}

saludar("Juan", despedir);

// ---

console.log("--- § 5 · Callback en operación asíncrona ---");

function obtenerUsuario(callback) {
  setTimeout(function() {
    var usuario = { id: 1, nombre: "María" };
    console.log("§5 · Callback async - Respuesta del servidor recibida");
    callback(usuario);
  }, 1000);
}

obtenerUsuario(function(usuario) {
  console.log("§5 · Callback async - Procesando usuario: " + usuario.nombre);
});


// ============================================================
// § 6 · PROMESAS
// ============================================================
console.log("--- § 6 · Promesa (éxito) ---");

function simularPeticion(exito) {
  return new Promise(function(resolve, reject) {
    setTimeout(function() {
      if (exito) {
        resolve("§6 · Promesa - Datos recibidos correctamente");
      } else {
        reject("§6 · Promesa - Error: no se pudieron obtener los datos");
      }
    }, 1500);
  });
}

simularPeticion(true)
  .then(function(resultado) {
    console.log(resultado);
  })
  .catch(function(error) {
    console.log(error);
  });

// ---

console.log("--- § 6 · Promesa (error) ---");

simularPeticion(false)
  .then(function(resultado) {
    console.log(resultado);
  })
  .catch(function(error) {
    console.log(error);
  });


// ============================================================
// § 7 · ASYNC / AWAIT
// ============================================================
console.log("--- § 7 · async/await (éxito) ---");

async function ejecutarConAwait(exito) {
  try {
    var resultado = await simularPeticion(exito);
    console.log("§7 · async/await - resultado: " + resultado);
  } catch (error) {
    console.log("§7 · async/await - error capturado: " + error);
  }
}

ejecutarConAwait(true);

// ---

console.log("--- § 7 · async/await (error) ---");

ejecutarConAwait(false);


// ============================================================
// DEMOS INTERACTIVAS
// ============================================================

// --- Demo: setTimeout y setInterval ---

var intervaloDemo = null;
var contadorDemo = 0;

document.getElementById("btn-settimeout").addEventListener("click", function() {
  var output = document.getElementById("output-timers");
  output.textContent = "⏳ Esperando 2 segundos...";
  console.log("Demo · setTimeout - Iniciado, esperando 2000 ms...");

  setTimeout(function() {
    output.textContent = "✅ setTimeout ejecutado después de 2000 ms";
    console.log("Demo · setTimeout - Ejecutado correctamente después de 2000 ms");
  }, 2000);
});

document.getElementById("btn-iniciar-intervalo").addEventListener("click", function() {
  if (intervaloDemo !== null) {
    return;
  }
  contadorDemo = 0;
  var output = document.getElementById("output-timers");
  console.log("Demo · setInterval - Iniciado");

  intervaloDemo = setInterval(function() {
    contadorDemo = contadorDemo + 1;
    output.textContent = "🔄 setInterval - vuelta: " + contadorDemo;
    console.log("Demo · setInterval - vuelta: " + contadorDemo);
  }, 1000);
});

document.getElementById("btn-detener-intervalo").addEventListener("click", function() {
  if (intervaloDemo === null) {
    return;
  }
  clearInterval(intervaloDemo);
  intervaloDemo = null;
  var output = document.getElementById("output-timers");
  output.textContent = "🛑 setInterval detenido en vuelta: " + contadorDemo;
  console.log("Demo · setInterval - Detenido en vuelta: " + contadorDemo);
});


// --- Demo: Promesas ---

function simularPeticionDemo(exito) {
  return new Promise(function(resolve, reject) {
    setTimeout(function() {
      if (exito) {
        resolve("Datos recibidos correctamente del servidor");
      } else {
        reject("Error 500: el servidor no respondió");
      }
    }, 1500);
  });
}

document.getElementById("btn-promesa-ok").addEventListener("click", function() {
  var output = document.getElementById("output-promesa");
  output.textContent = "⏳ Promesa pendiente...";
  console.log("Demo · Promesa - Estado: pendiente");

  simularPeticionDemo(true)
    .then(function(resultado) {
      output.textContent = "✅ Resuelta: " + resultado;
      console.log("Demo · Promesa - Estado: resuelta → " + resultado);
    })
    .catch(function(error) {
      output.textContent = "❌ Rechazada: " + error;
      console.log("Demo · Promesa - Estado: rechazada → " + error);
    });
});

document.getElementById("btn-promesa-error").addEventListener("click", function() {
  var output = document.getElementById("output-promesa");
  output.textContent = "⏳ Promesa pendiente...";
  console.log("Demo · Promesa - Estado: pendiente");

  simularPeticionDemo(false)
    .then(function(resultado) {
      output.textContent = "✅ Resuelta: " + resultado;
      console.log("Demo · Promesa - Estado: resuelta → " + resultado);
    })
    .catch(function(error) {
      output.textContent = "❌ Rechazada: " + error;
      console.log("Demo · Promesa - Estado: rechazada → " + error);
    });
});


// --- Demo: async / await ---

async function ejecutarDemo(exito) {
  var output = document.getElementById("output-async");
  output.textContent = "⏳ async/await - esperando respuesta...";
  console.log("Demo · async/await - Estado: pendiente");

  try {
    var resultado = await simularPeticionDemo(exito);
    output.textContent = "✅ async/await resuelto: " + resultado;
    console.log("Demo · async/await - Resuelto: " + resultado);
  } catch (error) {
    output.textContent = "❌ async/await error: " + error;
    console.log("Demo · async/await - Error capturado: " + error);
  }
}

document.getElementById("btn-async-ok").addEventListener("click", function() {
  ejecutarDemo(true);
});

document.getElementById("btn-async-error").addEventListener("click", function() {
  ejecutarDemo(false);
});
