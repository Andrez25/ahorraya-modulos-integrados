document.addEventListener("DOMContentLoaded", async function () {
  function sanitizar(texto) {
    var div = document.createElement("div");
    div.appendChild(document.createTextNode(String(texto)));
    return div.innerHTML;
  }

  function crearElemento(etiqueta, clases, texto) {
    var el = document.createElement(etiqueta);
    if (clases) el.className = clases;
    if (texto !== undefined) el.textContent = texto;
    return el;
  }

  async function verificarSesion() {
    var token = sessionStorage.getItem("adminToken");

    if (!token) {
      window.location.href = "../login/index.html";
      return false;
    }

    try {
      var respuesta = await fetch("/api/perfil", {
        headers: { Authorization: "Bearer " + token },
      });

      if (!respuesta.ok) {
        sessionStorage.clear();
        window.location.href = "../login/index.html";
        return false;
      }

      return true;
    } catch (error) {
      sessionStorage.clear();
      window.location.href = "../login/index.html";
      return false;
    }
  }

  var sesionValida = await verificarSesion();
  if (!sesionValida) return;

  var nombreAdmin = sessionStorage.getItem("adminUsuario") || "admin";
  var elNombreAdmin = document.getElementById("nombreAdmin");
  if (elNombreAdmin) elNombreAdmin.textContent = sanitizar(nombreAdmin);

  var botonSalir = document.getElementById("botonSalir");
  if (botonSalir) {
    botonSalir.addEventListener("click", function () {
      sessionStorage.clear();
      window.location.href = "../login/index.html";
    });
  }

  function actualizarReloj() {
    var reloj = document.getElementById("reloj");
    if (reloj) {
      var ahora = new Date();
      reloj.textContent = ahora.toLocaleTimeString("es-CO", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
    }
  }
  actualizarReloj();
  setInterval(actualizarReloj, 1000);

  var titulosPagina = {
    resumen: "Resumen General",
    usuarios: "Gestion de Usuarios",
    busquedas: "Busquedas y Tendencias",
    productos: "Catalogo de Productos",
    supermercados: "Panel de Supermercados",
    actividad: "Actividad en Vivo",
  };

  document.querySelectorAll(".item-menu").forEach(function (item) {
    item.addEventListener("click", function (evento) {
      evento.preventDefault();
      var seccion = item.getAttribute("data-seccion");

      if (!titulosPagina.hasOwnProperty(seccion)) return;

      document.querySelectorAll(".item-menu").forEach(function (i) {
        i.classList.remove("activo");
      });
      item.classList.add("activo");

      document.querySelectorAll(".seccion-panel").forEach(function (s) {
        s.classList.remove("activa");
      });

      var seccionActiva = document.getElementById("seccion-" + seccion);
      if (seccionActiva) seccionActiva.classList.add("activa");

      var tituloPagina = document.getElementById("tituloPagina");
      if (tituloPagina) tituloPagina.textContent = titulosPagina[seccion];
    });
  });

  var botonActualizar = document.getElementById("botonActualizar");
  if (botonActualizar) {
    botonActualizar.addEventListener("click", function () {
      botonActualizar.textContent = "Actualizando...";
      botonActualizar.disabled = true;
      setTimeout(function () {
        renderizarMetricas();
        botonActualizar.textContent = "Actualizar";
        botonActualizar.disabled = false;
      }, 800);
    });
  }

  var formularioProducto = document.getElementById("formularioProducto");
  var botonCancelarProducto = document.getElementById(
    "botonCancelarProducto",
  );

  if (formularioProducto) {
    formularioProducto.addEventListener("submit", async function (evento) {
      evento.preventDefault();

      var id = document.getElementById("productoId").value;
      var datos = {
        nombre: document.getElementById("productoNombre").value.trim(),
        precio_min: Number(
          document.getElementById("productoPrecioMin").value,
        ),
        precio_max: Number(
          document.getElementById("productoPrecioMax").value,
        ),
        supermercado_barato: document
          .getElementById("productoSupermercado")
          .value.trim(),
      };

      var token = sessionStorage.getItem("adminToken");
      var url = id ? "/api/productos/" + id : "/api/productos";
      var metodo = id ? "PUT" : "POST";

      try {
        var respuesta = await fetch(url, {
          method: metodo,
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + token,
          },
          body: JSON.stringify(datos),
        });

        if (!respuesta.ok) {
          window.alert("No se pudo guardar el producto.");
          return;
        }

        limpiarFormularioProducto();
        renderizarTablaProductos();
      } catch (error) {
        window.alert("Error de conexion con el servidor.");
      }
    });
  }

  if (botonCancelarProducto) {
    botonCancelarProducto.addEventListener(
      "click",
      limpiarFormularioProducto,
    );
  }

  var datosBusquedas = [
    { nombre: "Leche", conteo: "1.243 busquedas", tendencia: "sube" },
    { nombre: "Huevos", conteo: "1.087 busquedas", tendencia: "sube" },
    { nombre: "Arroz", conteo: "892 busquedas", tendencia: "sube" },
    { nombre: "Aceite", conteo: "784 busquedas", tendencia: "baja" },
    { nombre: "Azucar", conteo: "654 busquedas", tendencia: "baja" },
    { nombre: "Pollo", conteo: "543 busquedas", tendencia: "sube" },
    { nombre: "Pan tajado", conteo: "421 busquedas", tendencia: "sube" },
    { nombre: "Detergente", conteo: "398 busquedas", tendencia: "baja" },
    { nombre: "Cafe", conteo: "312 busquedas", tendencia: "sube" },
    { nombre: "Atun enlatado", conteo: "287 busquedas", tendencia: "sube" },
  ];

  var datosSupermercados = [
    {
      nombre: "D1",
      consultas: "3.421",
      productosCount: "1.240",
      ahorro: "$8.2M",
    },
    {
      nombre: "Ara",
      consultas: "2.987",
      productosCount: "980",
      ahorro: "$6.8M",
    },
    {
      nombre: "Exito",
      consultas: "2.341",
      productosCount: "2.100",
      ahorro: "$5.1M",
    },
    {
      nombre: "Olimpica",
      consultas: "1.876",
      productosCount: "1.650",
      ahorro: "$4.3M",
    },
    {
      nombre: "Jumbo",
      consultas: "1.543",
      productosCount: "2.400",
      ahorro: "$3.7M",
    },
    {
      nombre: "Carulla",
      consultas: "1.234",
      productosCount: "1.890",
      ahorro: "$2.9M",
    },
  ];

  var datosHorasUsuarios = [
    { hora: "6am", usuarios: 45 },
    { hora: "7am", usuarios: 120 },
    { hora: "8am", usuarios: 230 },
    { hora: "9am", usuarios: 340 },
    { hora: "10am", usuarios: 280 },
    { hora: "11am", usuarios: 320 },
    { hora: "12pm", usuarios: 410 },
    { hora: "1pm", usuarios: 380 },
    { hora: "2pm", usuarios: 290 },
    { hora: "3pm", usuarios: 360 },
    { hora: "4pm", usuarios: 430 },
    { hora: "5pm", usuarios: 520 },
    { hora: "6pm", usuarios: 480 },
    { hora: "7pm", usuarios: 390 },
    { hora: "8pm", usuarios: 280 },
    { hora: "9pm", usuarios: 180 },
  ];

  var datosDiasBusquedas = [
    { dia: "Lun", busquedas: 3200 },
    { dia: "Mar", busquedas: 4100 },
    { dia: "Mie", busquedas: 3800 },
    { dia: "Jue", busquedas: 4600 },
    { dia: "Vie", busquedas: 5200 },
    { dia: "Sab", busquedas: 6800 },
    { dia: "Dom", busquedas: 4300 },
  ];

  var datosCiudades = [
    { ciudad: "Bogota", porcentaje: 38 },
    { ciudad: "Medellin", porcentaje: 24 },
    { ciudad: "Cali", porcentaje: 16 },
    { ciudad: "Barranquilla", porcentaje: 10 },
    { ciudad: "Bucaramanga", porcentaje: 7 },
    { ciudad: "Otras", porcentaje: 5 },
  ];

  var datosSupermercadosStat = [
    { nombre: "D1", porcentaje: 32 },
    { nombre: "Ara", porcentaje: 28 },
    { nombre: "Exito", porcentaje: 22 },
    { nombre: "Olimpica", porcentaje: 12 },
    { nombre: "Jumbo", porcentaje: 6 },
  ];

  var eventosActividad = [
    "Maria G. busco leche entera en Bogota",
    "Carlos L. agrego huevos x30 al carrito en D1 por 9.500",
    "Nuevo usuario registrado desde Medellin",
    "Sofia H. planifico recorrido de 3 supermercados en Cali",
    "Diego T. ahorro 24.300 en su compra semanal",
    "Isabella R. busco arroz blanco - 4 opciones encontradas",
    "Alerta enviada: aceite vegetal bajo de precio en D1",
    "Miguel S. completo compra de 187.000 optimizada",
    "Valentina G. creo lista familiar compartida",
    "Sebastian D. comparo precios de pollo en 5 supermercados",
    "Camila M. ahorro 18.700 eligiendo D1 sobre Exito",
    "Nuevo usuario registrado desde Barranquilla",
  ];

  function formatearPeso(numero) {
    return "$" + numero.toLocaleString("es-CO");
  }

  function renderizarMetricas() {
    var contenedor = document.getElementById("cuadriculaMetricas");
    if (!contenedor) return;
    var metricas = [
      {
        valor: "1.284",
        etiqueta: "Usuarios activos hoy",
        cambio: "+12%",
        tipo: "metrica-verde",
      },
      {
        valor: "8.473",
        etiqueta: "Busquedas realizadas",
        cambio: "+23%",
        tipo: "metrica-azul",
      },
      {
        valor: "2.341",
        etiqueta: "Carritos creados",
        cambio: "+8%",
        tipo: "metrica-naranja",
      },
      {
        valor: "$12.4M",
        etiqueta: "Ahorro generado hoy",
        cambio: "+31%",
        tipo: "metrica-amarillo",
      },
      {
        valor: "934",
        etiqueta: "Recorridos planificados",
        cambio: "+17%",
        tipo: "metrica-morado",
      },
    ];
    contenedor.textContent = "";
    metricas.forEach(function (m) {
      var tarjeta = crearElemento("div", "tarjeta-metrica " + m.tipo);
      var valor = crearElemento("span", "metrica-valor", m.valor);
      var etiqueta = crearElemento("span", "metrica-etiqueta", m.etiqueta);
      var cambio = crearElemento(
        "span",
        "metrica-cambio cambio-positivo",
        m.cambio,
      );
      tarjeta.appendChild(valor);
      tarjeta.appendChild(etiqueta);
      tarjeta.appendChild(cambio);
      contenedor.appendChild(tarjeta);
    });
  }

  function construirColumnaGrafica(altura, tooltip, etiqueta, colorFondo) {
    var alturaMinima = 8;
    var alturaFinal = Math.max(altura, alturaMinima);

    var columna = crearElemento("div", "columna-grafica");
    var barra = crearElemento("div", "barra-grafica");
    barra.style.height = alturaFinal + "px";
    barra.style.background = colorFondo;

    var tip = crearElemento("span", "tooltip-barra", tooltip);
    barra.appendChild(tip);

    var etiq = crearElemento("span", "etiqueta-barra", etiqueta);
    columna.appendChild(barra);
    columna.appendChild(etiq);
    return columna;
  }

  function renderizarGraficaUsuarios() {
    var contenedor = document.getElementById("graficaUsuarios");
    if (!contenedor) return;
    var alturaMax = 160;
    var maximo = Math.max.apply(
      null,
      datosHorasUsuarios.map(function (d) {
        return d.usuarios;
      }),
    );
    contenedor.textContent = "";
    datosHorasUsuarios.forEach(function (dato) {
      var altura = Math.round((dato.usuarios / maximo) * alturaMax);
      var tooltip = dato.usuarios + " usuarios";
      var col = construirColumnaGrafica(
        altura,
        tooltip,
        dato.hora,
        "var(--primario)",
      );
      contenedor.appendChild(col);
    });
  }

  function renderizarGraficaBusquedas() {
    var contenedor = document.getElementById("graficaBusquedas");
    if (!contenedor) return;
    var alturaMax = 160;
    var maximo = Math.max.apply(
      null,
      datosDiasBusquedas.map(function (d) {
        return d.busquedas;
      }),
    );
    contenedor.textContent = "";
    datosDiasBusquedas.forEach(function (dato) {
      var altura = Math.round((dato.busquedas / maximo) * alturaMax);
      var tooltip = dato.busquedas.toLocaleString() + " busquedas";
      var col = construirColumnaGrafica(
        altura,
        tooltip,
        dato.dia,
        "var(--azul)",
      );
      contenedor.appendChild(col);
    });
  }

  function renderizarCiudades() {
    var contenedor = document.getElementById("listaCiudades");
    if (!contenedor) return;
    contenedor.textContent = "";
    datosCiudades.forEach(function (c) {
      var item = crearElemento("div", "item-ciudad");
      var nombre = crearElemento("span", "nombre-ciudad", c.ciudad);
      var barraCont = crearElemento("div", "barra-ciudad");
      var relleno = crearElemento("div", "relleno-ciudad");
      relleno.style.width = c.porcentaje + "%";
      var pct = crearElemento("span", "porcentaje-ciudad", c.porcentaje + "%");
      barraCont.appendChild(relleno);
      item.appendChild(nombre);
      item.appendChild(barraCont);
      item.appendChild(pct);
      contenedor.appendChild(item);
    });
  }

  function renderizarSupermercadosStat() {
    var contenedor = document.getElementById("listaSupermercadosStat");
    if (!contenedor) return;
    contenedor.textContent = "";
    datosSupermercadosStat.forEach(function (s) {
      var item = crearElemento("div", "item-supermercado-stat");
      var nombre = crearElemento("span", "nombre-supermercado-stat", s.nombre);
      var barraCont = crearElemento("div", "barra-supermercado-stat");
      var relleno = crearElemento("div", "relleno-supermercado-stat");
      relleno.style.width = s.porcentaje + "%";
      var pct = crearElemento(
        "span",
        "porcentaje-supermercado-stat",
        s.porcentaje + "%",
      );
      barraCont.appendChild(relleno);
      item.appendChild(nombre);
      item.appendChild(barraCont);
      item.appendChild(pct);
      contenedor.appendChild(item);
    });
  }

  async function renderizarTablaUsuarios() {
    var cuerpo = document.getElementById("tablaUsuarios");
    if (!cuerpo) return;

    var clasesEstado = {
      Activo: "estado-activo",
      Inactivo: "estado-inactivo",
      Nuevo: "estado-nuevo",
    };

    cuerpo.textContent = "";

    try {
      var token = sessionStorage.getItem("adminToken");
      var respuesta = await fetch("/api/usuarios", {
        headers: { Authorization: "Bearer " + token },
      });

      if (!respuesta.ok) {
        throw new Error("Respuesta no exitosa del servidor");
      }

      var usuarios = await respuesta.json();

      usuarios.forEach(function (usuario) {
        var fecha = new Date(usuario.fecha_registro).toLocaleDateString(
          "es-CO",
        );
        var fila = document.createElement("tr");
        var celdas = [
          "#" + (1000 + usuario.id),
          usuario.nombre,
          usuario.ciudad,
          fecha,
          String(usuario.busquedas),
          "",
        ];
        celdas.forEach(function (contenido, j) {
          var td = document.createElement("td");
          if (j === 5) {
            var span = crearElemento(
              "span",
              clasesEstado[usuario.estado] || "estado-nuevo",
              usuario.estado,
            );
            td.appendChild(span);
          } else {
            td.textContent = contenido;
          }
          fila.appendChild(td);
        });
        cuerpo.appendChild(fila);
      });
    } catch (error) {
      var fila = document.createElement("tr");
      var celda = document.createElement("td");
      celda.colSpan = 6;
      celda.textContent = "No se pudieron cargar los usuarios reales.";
      fila.appendChild(celda);
      cuerpo.appendChild(fila);
    }
  }

  function renderizarBusquedas() {
    var contenedor = document.getElementById("listaBusquedas");
    if (!contenedor) return;
    contenedor.textContent = "";
    datosBusquedas.forEach(function (b, i) {
      var item = crearElemento("div", "item-busqueda");
      var posicion = crearElemento("div", "posicion-busqueda", String(i + 1));
      var nombre = crearElemento("span", "nombre-busqueda", b.nombre);
      var conteo = crearElemento("span", "conteo-busqueda", b.conteo);
      var clase = b.tendencia === "sube" ? "tendencia-sube" : "tendencia-baja";
      var simbolo = b.tendencia === "sube" ? "+" : "-";
      var tend = crearElemento("span", "tendencia-busqueda " + clase, simbolo);
      item.appendChild(posicion);
      item.appendChild(nombre);
      item.appendChild(conteo);
      item.appendChild(tend);
      contenedor.appendChild(item);
    });
  }

  async function cargarProductos() {
    var token = sessionStorage.getItem("adminToken");
    var respuesta = await fetch("/api/productos", {
      headers: { Authorization: "Bearer " + token },
    });

    if (!respuesta.ok) {
      throw new Error("No se pudieron cargar los productos");
    }

    return respuesta.json();
  }

  function cargarProductoEnFormulario(producto) {
    document.getElementById("productoId").value = producto.id;
    document.getElementById("productoNombre").value = producto.nombre;
    document.getElementById("productoPrecioMin").value = producto.precio_min;
    document.getElementById("productoPrecioMax").value = producto.precio_max;
    document.getElementById("productoSupermercado").value =
      producto.supermercado_barato;

    document.getElementById("tituloFormularioProducto").textContent =
      "Editar producto";
    document.getElementById("botonGuardarProducto").textContent =
      "Guardar cambios";
    document.getElementById("botonCancelarProducto").style.display =
      "inline-block";
  }

  function limpiarFormularioProducto() {
    var formulario = document.getElementById("formularioProducto");
    if (formulario) formulario.reset();
    document.getElementById("productoId").value = "";
    document.getElementById("tituloFormularioProducto").textContent =
      "Agregar producto";
    document.getElementById("botonGuardarProducto").textContent =
      "Agregar producto";
    document.getElementById("botonCancelarProducto").style.display = "none";
  }

  async function eliminarProducto(id) {
    if (!window.confirm("Seguro que quieres eliminar este producto?")) return;

    var token = sessionStorage.getItem("adminToken");
    try {
      var respuesta = await fetch("/api/productos/" + id, {
        method: "DELETE",
        headers: { Authorization: "Bearer " + token },
      });

      if (!respuesta.ok) {
        window.alert("No se pudo eliminar el producto.");
        return;
      }

      renderizarTablaProductos();
    } catch (error) {
      window.alert("Error de conexion con el servidor.");
    }
  }

  async function renderizarTablaProductos() {
    var cuerpo = document.getElementById("tablaProductos");
    if (!cuerpo) return;
    cuerpo.textContent = "";

    try {
      var productos = await cargarProductos();

      productos.forEach(function (p) {
        var diferencia = p.precio_max - p.precio_min;
        var porcentaje = Math.round((diferencia / p.precio_max) * 100);
        var fila = document.createElement("tr");

        var celdaNombre = document.createElement("td");
        celdaNombre.textContent = p.nombre;

        var celdaMin = document.createElement("td");
        celdaMin.textContent = formatearPeso(p.precio_min);
        celdaMin.style.color = "var(--primario)";
        celdaMin.style.fontWeight = "700";

        var celdaMax = document.createElement("td");
        celdaMax.textContent = formatearPeso(p.precio_max);
        celdaMax.style.color = "#ff4444";

        var celdaDiferencia = document.createElement("td");
        var spanDiferencia = crearElemento(
          "span",
          "estado-activo",
          formatearPeso(diferencia) + " (" + porcentaje + "%)",
        );
        celdaDiferencia.appendChild(spanDiferencia);

        var celdaSupermercado = document.createElement("td");
        celdaSupermercado.textContent = p.supermercado_barato;

        var celdaVeces = document.createElement("td");
        celdaVeces.textContent = p.veces_buscado.toLocaleString();

        var celdaAcciones = document.createElement("td");
        var botonEditar = crearElemento("button", "boton-editar", "Editar");
        botonEditar.type = "button";
        botonEditar.addEventListener("click", function () {
          cargarProductoEnFormulario(p);
        });
        var botonEliminar = crearElemento(
          "button",
          "boton-eliminar",
          "Eliminar",
        );
        botonEliminar.type = "button";
        botonEliminar.addEventListener("click", function () {
          eliminarProducto(p.id);
        });
        celdaAcciones.appendChild(botonEditar);
        celdaAcciones.appendChild(botonEliminar);

        fila.appendChild(celdaNombre);
        fila.appendChild(celdaMin);
        fila.appendChild(celdaMax);
        fila.appendChild(celdaDiferencia);
        fila.appendChild(celdaSupermercado);
        fila.appendChild(celdaVeces);
        fila.appendChild(celdaAcciones);
        cuerpo.appendChild(fila);
      });
    } catch (error) {
      var fila = document.createElement("tr");
      var celda = document.createElement("td");
      celda.colSpan = 7;
      celda.textContent = "No se pudieron cargar los productos.";
      fila.appendChild(celda);
      cuerpo.appendChild(fila);
    }
  }

  function renderizarSupermercadosPanel() {
    var contenedor = document.getElementById("cuadriculaSupermercados");
    if (!contenedor) return;
    contenedor.textContent = "";
    datosSupermercados.forEach(function (s) {
      var tarjeta = crearElemento("div", "tarjeta-supermercado-panel");
      var cabecera = crearElemento("div", "supermercado-cabecera");
      var info = crearElemento("div");
      var nombre = crearElemento("div", "supermercado-nombre-panel", s.nombre);
      var estado = crearElemento("span", "supermercado-estado", "Activo");
      var stats = crearElemento("div", "supermercado-stats");

      var statConsultas = crearElemento("div", "supermercado-stat");
      var valConsultas = crearElemento(
        "span",
        "supermercado-stat-valor",
        s.consultas,
      );
      var etqConsultas = crearElemento(
        "span",
        "supermercado-stat-etiqueta",
        "Consultas hoy",
      );
      statConsultas.appendChild(valConsultas);
      statConsultas.appendChild(etqConsultas);

      var statProductos = crearElemento("div", "supermercado-stat");
      var valProductos = crearElemento(
        "span",
        "supermercado-stat-valor",
        s.productosCount,
      );
      var etqProductos = crearElemento(
        "span",
        "supermercado-stat-etiqueta",
        "Productos",
      );
      statProductos.appendChild(valProductos);
      statProductos.appendChild(etqProductos);

      var statAhorro = crearElemento("div", "supermercado-stat");
      statAhorro.style.gridColumn = "1 / -1";
      var valAhorro = crearElemento(
        "span",
        "supermercado-stat-valor",
        s.ahorro,
      );
      var etqAhorro = crearElemento(
        "span",
        "supermercado-stat-etiqueta",
        "Ahorro generado este mes",
      );
      statAhorro.appendChild(valAhorro);
      statAhorro.appendChild(etqAhorro);

      info.appendChild(nombre);
      info.appendChild(estado);
      cabecera.appendChild(info);
      stats.appendChild(statConsultas);
      stats.appendChild(statProductos);
      stats.appendChild(statAhorro);
      tarjeta.appendChild(cabecera);
      tarjeta.appendChild(stats);
      contenedor.appendChild(tarjeta);
    });
  }

  function crearEventoActividad(desc) {
    var div = crearElemento("div", "evento-actividad");
    var txt = crearElemento("span", "evento-descripcion", desc);
    var time = crearElemento("span", "evento-tiempo", "Ahora mismo");
    div.appendChild(txt);
    div.appendChild(time);
    return div;
  }

  function renderizarFeedActividad() {
    var contenedor = document.getElementById("feedActividad");
    if (!contenedor) return;
    contenedor.textContent = "";
    eventosActividad.forEach(function (desc) {
      var minutosAtras = Math.floor(Math.random() * 60);
      var div = crearElemento("div", "evento-actividad");
      var txt = crearElemento("span", "evento-descripcion", desc);
      var time = crearElemento(
        "span",
        "evento-tiempo",
        minutosAtras === 0 ? "Ahora mismo" : "Hace " + minutosAtras + " min",
      );
      div.appendChild(txt);
      div.appendChild(time);
      contenedor.appendChild(div);
    });
  }

  function renderizarMetricasVivo() {
    var contenedor = document.getElementById("metricasVivo");
    if (!contenedor) return;
    var items = [
      { etiqueta: "Usuarios en linea ahora", valor: "284" },
      { etiqueta: "Busquedas ultimo minuto", valor: "47" },
      { etiqueta: "Carritos activos", valor: "132" },
      { etiqueta: "Recorridos en curso", valor: "38" },
      { etiqueta: "Alertas enviadas hoy", valor: "1.204" },
    ];
    contenedor.textContent = "";
    items.forEach(function (item) {
      var fila = crearElemento("div", "metrica-vivo-item");
      var etiq = crearElemento("span", "metrica-vivo-etiqueta", item.etiqueta);
      var val = crearElemento("span", "metrica-vivo-valor", item.valor);
      fila.appendChild(etiq);
      fila.appendChild(val);
      contenedor.appendChild(fila);
    });
  }

  var bases = [284, 47, 132, 38, 1204];

  setInterval(function () {
    var seccionActiva = document.querySelector(".seccion-panel.activa");
    if (seccionActiva && seccionActiva.id === "seccion-actividad") {
      var contenedor = document.getElementById("feedActividad");
      if (contenedor) {
        var desc =
          eventosActividad[Math.floor(Math.random() * eventosActividad.length)];
        var div = crearEventoActividad(desc);
        contenedor.insertBefore(div, contenedor.firstChild);
        if (contenedor.children.length > 20) {
          contenedor.removeChild(contenedor.lastChild);
        }
      }
      var metricasVivo = document.querySelectorAll(".metrica-vivo-valor");
      metricasVivo.forEach(function (el, i) {
        var variacion = Math.floor(Math.random() * 10) - 4;
        el.textContent = (bases[i] + variacion).toLocaleString();
      });
    }
  }, 3000);

  renderizarMetricas();
  renderizarGraficaUsuarios();
  renderizarGraficaBusquedas();
  renderizarCiudades();
  renderizarSupermercadosStat();
  renderizarTablaUsuarios();
  renderizarBusquedas();
  renderizarTablaProductos();
  renderizarSupermercadosPanel();
  renderizarFeedActividad();
  renderizarMetricasVivo();
});
