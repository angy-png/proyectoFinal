var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var empresas;
(function (empresas) {
    class C_empresas {
        constructor() {
            this.empresas = new Map();
            this.empresasFiltrados = [];
            this.formatFecha = d3.timeFormat("%d/%m/%Y, %I:%M:%S %p");
            this.formatInputFecha = d3.timeFormat("%Y-%m-%dT%H:%M");
            this.pantallaEmpresa();
            this.formularioEmpresa();
            this.confirmacionEmpresa();
            this.contenidoFormulario();
            this.crearControles();
            this.crearTabla();
            this.cargar();
        }
        // onEmpresasChange guarda internamente la función que se le 
        // pasó desde apps.ts
        setOnEmpresasChange(callback) {
            this.onEmpresasChange = callback;
        }
        // Ejecuta el callback registrado
        // Se llama cuando algo cambia (ej. agregar/eliminar empresa)
        // y dispara renderTabla y llenarSelectEmpresas automáticamente
        notificarCambio() {
            if (this.onEmpresasChange)
                this.onEmpresasChange();
        }
        //Extrae lo que contiene mapa
        getEmpresas() {
            console.log("Empresas cargadas");
            console.log(this.empresas);
            return this.empresas;
        }
        ;
        //Pantallas principales
        pantallaEmpresa() {
            this._ventanaEmpresa = new ventanaControl.ventanaControl({
                id: "VentanaEmpresas",
                ancho: 900, alto: 400,
                colorFondo: "white", titulo: "Empresas",
                onClose() {
                    console.log("ventana empresas fue cerrada");
                },
            });
            this._conten = this._ventanaEmpresa._contenedor;
        }
        ;
        formularioEmpresa() {
            this._ventanaFormulario = new ventanaControl.ventanaControl({
                id: "modal-empresa",
                ancho: 400,
                alto: 350,
                colorFondo: "#a5c9f1ff",
                titulo: "Usuario",
                modal: true,
                onClose() {
                    console.log("Modal empresa cerrado");
                }
            });
        }
        ;
        confirmacionEmpresa() {
            this._ventanaConfirmacion = new ventanaControl.ventanaControl({
                id: "condirmacion-empresa",
                ancho: 400,
                alto: 350,
                colorFondo: "#e39883ff",
                titulo: "Empresa",
                modal: true,
                onClose: () => console.log("confirmacion empresa cerrado"),
            });
        }
        //Contenido del modal de empresas
        contenidoFormulario() {
            const formulario = this._ventanaFormulario._contenido;
            formulario.append("h3").attr("id", "titulo-modal-empre");
            formulario.append("p").text("Nombre");
            formulario.append("input").attr("id", "nombre-empre");
            formulario.append("p").text("RFC");
            formulario.append("input").attr("id", "rfc-empre");
            formulario.append("p").text("Teléfono");
            formulario.append("input").attr("id", "telefono-empre");
            formulario.append("p").text("Activo");
            const select = formulario.append("select").attr("id", "activo-empre");
            select.append("option").attr("value", "true").text("Sí");
            select.append("option").attr("value", "false").text("No");
            formulario.append("p").text("Fecha de registro");
            formulario.append("input").attr("id", "fechaRegistro-empre").attr("type", "datetime-local");
            formulario.append("button")
                .text("Guardar")
                .attr("id", "btn-guardar-empre")
                .style("margin-right", "10px");
        }
        ;
        //Mostrar modal de agregar, editar o eliminar y hacer lo correspondiente
        abrirFormulario(esAgregar, datosExistentes) {
            d3.select("#titulo-modal-empre").text(esAgregar ? "Agregar empresa" : "Editar empresa");
            if (!esAgregar && datosExistentes) {
                document.getElementById("nombre-empre").value = datosExistentes.nombre;
                document.getElementById("rfc-empre").value = datosExistentes.rfc;
                document.getElementById("telefono-empre").value = datosExistentes.telefono.toString();
                document.getElementById("activo-empre").value = datosExistentes.activo ? "true" : "false";
                document.getElementById("fechaRegistro-empre").value = this.formatInputFecha(datosExistentes.fechaRegistro);
            }
            else {
                document.getElementById("nombre-empre").value = "";
                document.getElementById("rfc-empre").value = "";
                document.getElementById("telefono-empre").value = "";
                document.getElementById("activo-empre").value = "true";
                document.getElementById("fechaRegistro-empre").value = this.formatInputFecha(new Date());
            }
            document.getElementById("btn-guardar-empre").onclick = () => {
                this.guardarEmpresa(esAgregar, datosExistentes);
            };
            this._ventanaFormulario.mostrar();
        }
        ;
        guardarEmpresa(esAgregar, datosExistentes) {
            return __awaiter(this, void 0, void 0, function* () {
                const nuevaEmpresa = {
                    nombre: document.getElementById("nombre-empre").value,
                    rfc: document.getElementById("rfc-empre").value,
                    telefono: Number(document.getElementById("telefono-empre").value),
                    activo: document.getElementById("activo-empre").value === "true",
                    fechaRegistro: new Date(document.getElementById("fechaRegistro-empre").value),
                };
                if (esAgregar) {
                    const response = yield fetch(`http://localhost:51743/Service1.svc/AgregarEmpresa`, {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            Nombre: nuevaEmpresa.nombre,
                            Rfc: nuevaEmpresa.rfc,
                            Telefono: nuevaEmpresa.telefono,
                            Activo: nuevaEmpresa.activo,
                            FechaRegistro: nuevaEmpresa.fechaRegistro
                        })
                    });
                    // Leer la respuesta como JSON
                    const data = yield response.json();
                    console.log("datos de data:", data);
                    if (!response.ok) {
                        alert(`No se pudo guardar la empresa: ${response.status} ${response.statusText}`);
                        throw new Error(`Error en la petición: ${response.status} ${response.statusText}`);
                    }
                    const maxId = Math.max(0, ...Array.from(this.empresas.keys()));
                    nuevaEmpresa.id = maxId + 1;
                    this.empresas.set(nuevaEmpresa.id, nuevaEmpresa);
                    // Notificar al usuario
                    alert("¡Empresa guardada correctamente!");
                }
                else if (datosExistentes) {
                    const datos = {
                        Id: datosExistentes.id,
                        Nombre: nuevaEmpresa.nombre || null,
                        Rfc: nuevaEmpresa.rfc || null,
                        Telefono: nuevaEmpresa.telefono || null,
                        Activo: nuevaEmpresa.activo,
                        FechaRegistro: nuevaEmpresa.fechaRegistro || null
                    };
                    const response = yield fetch(`http://localhost:51743/Service1.svc/EditarEmpresa`, {
                        method: "PUT",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(datos)
                    });
                    console.log("datos a editar: ", JSON.stringify(datos));
                    const data = yield response.json();
                    console.log("respuesta del backend", data);
                    if (!response.ok) {
                        alert(`No se pudo actualizar la empresa: ${response.status} ${response.statusText}`);
                        throw new Error(`Error en la petición: ${response.status} ${response.statusText}`);
                    }
                    this.empresas.set(datosExistentes.id, Object.assign(Object.assign({}, datosExistentes), nuevaEmpresa));
                    alert(`¡Empresa "${nuevaEmpresa.nombre}" editada correctamente!`);
                }
                this.renderTabla(Array.from(this.empresas.values()));
                this._ventanaFormulario.ocultar();
                this.notificarCambio();
            });
        }
        ;
        abrirConfirmacion(empresa) {
            const confirmacion = this._ventanaConfirmacion._contenido;
            let mensaje = confirmacion.select("p");
            // Si ya existe p, solo actualizamos el texto
            if (!mensaje.empty()) {
                mensaje.text(`¿Estás seguro de que deseas eliminar la empresa "${empresa.nombre}"?`);
            }
            else {
                confirmacion.append("h2").text("Confirmar eliminación");
                confirmacion.append("p")
                    .text(`¿Estás seguro de que deseas eliminar la empresa "${empresa.nombre}"?`)
                    .style("margin-bottom", "20px");
                const botones = confirmacion.append("div").style("display", "flex").style("gap", "10px");
                botones.append("button")
                    .text("Sí, eliminar")
                    .on("click", () => __awaiter(this, void 0, void 0, function* () {
                    try {
                        const response = yield fetch(`http://localhost:51743/Service1.svc/BorrarEmpresa/${empresa.id}`, {
                            method: "DELETE"
                        });
                        if (!response.ok) {
                            throw new Error(`Error al borrar: ${response.status}`);
                        }
                        alert(`Empresa eliminada:  ${empresa.nombre}`);
                        this.empresas.delete(empresa.id);
                        this.renderTabla(Array.from(this.empresas.values()));
                        this._ventanaConfirmacion.ocultar();
                        this.notificarCambio();
                    }
                    catch (error) {
                        alert(`La empresa: ${empresa.nombre} no pudo ser eliminada`);
                        console.log("error eliminando empresas:", error);
                    }
                }));
            }
            this._ventanaConfirmacion.mostrar();
        }
        ;
        //Controles de busqueda por nombre y boton de agregar nueva empresa
        crearControles() {
            const contenedorInput = this._conten
                .append("div")
                .style("display", "flex")
                .style("gap", "10px");
            const inputTexto = contenedorInput
                .append("input")
                .attr("type", "text")
                .attr("placeholder", "Filtrar por nombre");
            const aplicarFiltro = () => {
                const textoBusqueda = inputTexto.property("value") || "";
                this.filtrar(textoBusqueda);
            };
            inputTexto.on("input", aplicarFiltro);
            contenedorInput.append("img")
                .attr("src", "images/nuevo.svg")
                .attr("width", 30)
                .attr("height", 30)
                .style("cursor", "pointer")
                .style("margin-left", "auto")
                .on("click", () => this.abrirFormulario(true));
        }
        ;
        filtrar(nombre) {
            this.empresasFiltrados = Array.from(this.empresas.values()) //map a array 
                .filter(u => {
                // Filtrar por nombre si se escribió algo, true si nombre es vacío, null, undefined, etc.  (|| = o)
                const coincideNombre = !nombre || u.nombre.toLowerCase().includes(nombre.toLowerCase());
                return coincideNombre;
            });
            this.renderTabla(this.empresasFiltrados);
        }
        ;
        //Crear la tabla base 
        crearTabla() {
            const tabla = this._conten.append("table")
                .attr("id", "tabla-empresas")
                .style("width", "100%")
                .style("border-collapse", "collapse")
                .style("margin-top", "20px");
            const thead = tabla.append("thead");
            this.trHead = thead.append("tr");
            this.trHead.append("th")
                .text("Acciones")
                .style("border", "1px solid black")
                .style("background-color", "#bde9c4ff")
                .style("padding", "4px");
            this.crearColumnaOrdenable("Nombre", "nombre");
            this.crearColumnaOrdenable("RFC", "rfc");
            this.crearColumnaOrdenable("Teléfono", "telefono");
            this.crearColumnaOrdenable("Activo", "activo");
            this.crearColumnaOrdenable("Fecha registro", "fechaRegistro");
            //Cuerpo de tabla
            tabla.append("tbody").attr("id", "tabla-empresas-body");
        }
        ;
        crearColumnaOrdenable(titulo, campo) {
            const th = this.trHead.append("th")
                .style("border", "1px solid black")
                .style("background-color", "#bde9c4ff")
                .style("padding", "4px");
            const cont = th.append("div")
                .style("display", "flex")
                .style("justify-content", "space-between")
                .style("align-items", "center");
            cont.append("span").text(titulo);
            const flechas = cont.append("span")
                .style("display", "flex")
                .style("flex-direction", "column")
                .style("line-height", "20px");
            flechas.append("span")
                .attr("class", `flecha-asc-${campo}`)
                .style("cursor", "pointer")
                .style("font-size", "10px")
                .style("color", "gray")
                .text("▲")
                .on("click", (event, d) => {
                if (this.elementoAntes) {
                    this.elementoAntes.style("color", "gray");
                }
                const datosOrdenados = usuarios.ordenar(this.empresasFiltrados, campo, true);
                this.empresasFiltrados = datosOrdenados;
                this.renderTabla(datosOrdenados);
                var ele = d3.select(event.currentTarget).style("color", "black");
                this.elementoAntes = ele;
            });
            flechas.append("span")
                .attr("class", `flecha-desc-${campo}`)
                .style("cursor", "pointer")
                .style("font-size", "10px")
                .style("color", "gray")
                .text("▼")
                .on("click", (event, d) => {
                if (this.elementoAntes)
                    this.elementoAntes.style("color", "gray");
                const datosOrdenados = usuarios.ordenar(this.empresasFiltrados, campo, false);
                this.empresasFiltrados = datosOrdenados;
                this.renderTabla(datosOrdenados);
                var ele = d3.select(event.currentTarget).style("color", "black");
                this.elementoAntes = ele;
            });
        }
        ;
        //extraer los datos y verificar que cumpla con la interfaz 
        cargarrrrr() {
            return __awaiter(this, arguments, void 0, function* (recargarJson = true) {
                if (recargarJson) {
                    try {
                        const response = yield fetch("http://localhost:51743/Service1.svc/ObtenerEmpresas");
                        console.log("Response status:", response.status);
                        const data = yield response.json();
                        console.log("Data recibida:", data);
                        for (let i = 0; i < data.length; i++) {
                            const item = data[i];
                            const empreNueva = {
                                id: item.Id !== undefined && item.Id !== null ? Number(item.Id) : 0,
                                nombre: item.Nombre ? String(item.Nombre) : "No existe",
                                rfc: item.Rfc ? String(item.Rfc) : "No existe",
                                telefono: item.Telefono !== undefined && item.Telefono !== null ? Number(item.Telefono) : 0,
                                activo: item.Activo !== undefined && item.Activo !== null ? item.Activo == true || item.Activo === "true" : false,
                                fechaRegistro: item.FechaRegistro ? new Date(item.FechaRegistro) : new Date()
                            };
                            this.empresas.set(empreNueva.id, empreNueva);
                            console.log("nueva empresa" + empreNueva.telefono);
                        }
                    }
                    catch (error) {
                        console.error("Error al cargar o parsear empresas.json:", error);
                    }
                    this.renderTabla(Array.from(this.empresas.values()));
                    console.log(Array.from(this.empresas.values()));
                }
            });
        }
        ;
        //extraer los datos y verificar que cumpla con la interfaz 
        cargar() {
            return __awaiter(this, arguments, void 0, function* (recargarJson = true) {
                if (recargarJson) {
                    try {
                        const response = yield fetch("./empresas.json");
                        const data = yield response.json();
                        for (let i = 0; i < data.length; i++) {
                            const item = data[i];
                            const empreNueva = {
                                id: item.id !== undefined && item.id !== null ? Number(item.id) : 0,
                                nombre: item.nombre ? String(item.nombre) : "",
                                rfc: item.rfc ? String(item.rfc) : "",
                                telefono: item.telefono !== undefined && item.telefono !== null ? Number(item.telefono) : 0,
                                activo: item.activo !== undefined && item.activo !== null ? item.activo == true || item.activo === "true" : false,
                                fechaRegistro: item.fechaRegistro ? new Date(item.fechaRegistro) : new Date()
                            };
                            this.empresas.set(empreNueva.id, empreNueva);
                            console.log("nueva empresa" + empreNueva.fechaRegistro);
                        }
                    }
                    catch (error) {
                        console.error("Error al cargar o parsear empresas.json:", error);
                    }
                    this.empresasFiltrados = Array.from(this.empresas.values());
                    this.renderTabla(this.empresasFiltrados);
                }
            });
        }
        ;
        //renderizar la tabla al agregar, editar y eliminar
        renderTabla(data) {
            const tbody = d3.select("#tabla-empresas-body");
            const columnas = ["nombre", "rfc", "telefono", "activo", "fechaRegistro"];
            const filas = tbody.selectAll("tr")
                .data(data, d => d.id)
                .join(enter => {
                const tr = enter.append("tr");
                console.log("Datos a renderizar en tabla:", data);
                const acciones = tr.append("td")
                    .classed("acciones", true)
                    .style("border", "1px solid black")
                    .style("padding", "6px")
                    .append("div")
                    .style("display", "flex")
                    .style("gap", "10px");
                acciones.append("img")
                    .attr("src", "images/editar.svg")
                    .attr("width", 20)
                    .attr("height", 20)
                    .style("cursor", "pointer")
                    // Evento del DOM y dato asociado al elemento
                    .on("click", (event, d) => {
                    const usuarioActualizado = this.empresas.get(d.id);
                    if (usuarioActualizado)
                        this.abrirFormulario(false, usuarioActualizado);
                });
                acciones.append("img")
                    .attr("src", "images/eliminar.svg")
                    .attr("width", 20)
                    .attr("height", 20)
                    .style("cursor", "pointer")
                    .on("click", (event, d) => this.abrirConfirmacion(d));
                for (let i = 0; i < columnas.length; i++) {
                    const clave = columnas[i];
                    console.log("valos en enter");
                    console.log(columnas[i]);
                    tr.append("td")
                        .classed(`data-col-${i}`, true)
                        .style("border", "1px solid black")
                        .style("padding", "6px")
                        .text(d => {
                        const valor = d[clave];
                        if (clave === 'activo') {
                            return valor ? "Si" : "No";
                        }
                        return valor instanceof Date ? this.formatFecha(valor) : String(valor);
                    });
                }
                return tr;
            }, update => {
                for (let i = 0; i < columnas.length; i++) {
                    const clave = columnas[i];
                    update.select(`td.data-col-${i}`)
                        .text(d => {
                        const valor = d[clave];
                        if (clave === 'activo') {
                            return valor ? "Si" : "No";
                        }
                        return valor instanceof Date ? this.formatFecha(valor) : String(valor);
                    });
                }
                ;
                return update;
            }, exit => exit.remove());
        }
        ;
        abrirPantallaEmpresas() {
            this._ventanaEmpresa.mostrar();
        }
        ;
        cerrarPantallaEmpresas() {
            this._ventanaEmpresa.ocultar();
        }
        ;
    }
    empresas.C_empresas = C_empresas;
})(empresas || (empresas = {}));
//# sourceMappingURL=empresas.js.map