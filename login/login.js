document.addEventListener("DOMContentLoaded", function () {
  function animarContador(idElemento, valorFinal, prefijo, sufijo) {
    var prefijoCadena = prefijo || "";
    var sufijoCadena = sufijo || "";
    var elemento = document.getElementById(idElemento);
    if (!elemento) return;
    var actual = 0;
    var paso = Math.ceil(valorFinal / 60);
    var temporizador = setInterval(function () {
      actual = Math.min(actual + paso, valorFinal);
      elemento.textContent =
        prefijoCadena + actual.toLocaleString() + sufijoCadena;
      if (actual >= valorFinal) clearInterval(temporizador);
    }, 30);
  }

  animarContador("contUsuarios", 1284, "", "");
  animarContador("contBusquedas", 8473, "", "");
  animarContador("contAhorro", 12, "$", "M");

  var botonVer = document.getElementById("botonVer");
  var campoContrasena = document.getElementById("contrasena");
  if (botonVer && campoContrasena) {
    botonVer.addEventListener("click", function () {
      var esTexto = campoContrasena.type === "text";
      campoContrasena.type = esTexto ? "password" : "text";
      botonVer.textContent = esTexto ? "Ver" : "Ocultar";
    });
  }

  var formulario = document.getElementById("formularioLogin");
  var alertaError = document.getElementById("alertaError");
  var botonIngresar = document.getElementById("botonIngresar");
  var textoBoton = document.getElementById("textoBoton");
  var cargandoBoton = document.getElementById("cargandoBoton");

  var intentosFallidos = 0;
  var bloqueadoHasta = 0;

  if (formulario) {
    formulario.addEventListener("submit", function (evento) {
      evento.preventDefault();

      var ahora = Date.now();
      if (ahora < bloqueadoHasta) {
        var segundosRestantes = Math.ceil((bloqueadoHasta - ahora) / 1000);
        alertaError.textContent =
          "Demasiados intentos. Espera " + segundosRestantes + " segundos.";
        alertaError.classList.add("visible");
        return;
      }

      var usuarioIngresado = document.getElementById("usuario").value.trim();
      var contrasenaIngresada = document.getElementById("contrasena").value;

      if (usuarioIngresado.length > 50 || contrasenaIngresada.length > 100) {
        alertaError.textContent = "Los datos ingresados no son validos.";
        alertaError.classList.add("visible");
        return;
      }

      botonIngresar.disabled = true;
      textoBoton.style.display = "none";
      cargandoBoton.style.display = "inline";
      alertaError.classList.remove("visible");

      fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          usuario: usuarioIngresado,
          contrasena: contrasenaIngresada,
        }),
      })
        .then(function (respuesta) {
          return respuesta.json().then(function (datos) {
            return { ok: respuesta.ok, datos: datos };
          });
        })
        .then(function (resultado) {
          if (resultado.ok) {
            intentosFallidos = 0;
            sessionStorage.setItem("adminToken", resultado.datos.token);
            sessionStorage.setItem("adminUsuario", resultado.datos.usuario);
            window.location.href = "../dashboard/index.html";
            return;
          }

          intentosFallidos++;
          if (intentosFallidos >= 3) {
            bloqueadoHasta = Date.now() + 30000;
            alertaError.textContent =
              "Demasiados intentos fallidos. Bloqueado por 30 segundos.";
          } else {
            alertaError.textContent =
              resultado.datos.mensaje +
              ". Intento " +
              intentosFallidos +
              " de 3.";
          }
          alertaError.classList.add("visible");
          botonIngresar.disabled = false;
          textoBoton.style.display = "inline";
          cargandoBoton.style.display = "none";
          campoContrasena.value = "";
          campoContrasena.focus();
        })
        .catch(function () {
          alertaError.textContent =
            "No se pudo conectar con el servidor. Verifica que el backend este corriendo.";
          alertaError.classList.add("visible");
          botonIngresar.disabled = false;
          textoBoton.style.display = "inline";
          cargandoBoton.style.display = "none";
        });
    });
  }
});
