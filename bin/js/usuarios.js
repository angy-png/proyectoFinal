var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var usuarios;
(function (usuarios) {
    class C_Usuarios {
        constructor(empresasRef) {
            this.usuarios = new Map();
            this.usuariosFiltrados = [];
            this.empresas = empresasRef;
            this.pantallaUsuario();
            this.formularioUsuario();
            this.confirmacionUsuario();
            this.contenidoFormulario();
            this.crearControles();
            this.crearTabla();
            this.cargar();
        }
        //Creacion de la pantalla principal y modal
        pantallaUsuario() {
            this._ventanaUsuario = new ventanaControl.ventanaControl({
                id: "ventanaUsuarios",
                ancho: 900,
                alto: 400,
                colorFondo: "white",
                titulo: "Usuarios",
                onClose() {
                    console.log("La ventana de usuario fue cerrada");
                },
            });
            this._conten = this._ventanaUsuario._contenedor;
        }
        formularioUsuario() {
            this._ventanaFormulario = new ventanaControl.ventanaControl({
                id: "modal-usuario",
                ancho: 400,
                alto: 350,
                colorFondo: "#a5c9f1ff",
                titulo: "Usuario",
                modal: true,
                onClose: () => console.log("Modal usuario cerrado"),
            });
        }
        confirmacionUsuario() {
            this._ventanaConfirmacion = new ventanaControl.ventanaControl({
                id: "condirmacion-usuario",
                ancho: 400,
                alto: 350,
                colorFondo: "#e39883ff",
                titulo: "Usuario",
                modal: true,
                onClose: () => console.log("confirmacion usuario cerrado"),
            });
        }
        //Contenido del modal de usuarios
        contenidoFormulario() {
            const formulario = this._ventanaFormulario._contenido;
            formulario.append("h3").attr("id", "titulo-modal-user");
            formulario.append("p").text("Nombre");
            formulario.append("input").attr("id", "nombre-user");
            formulario.append("p").text("Apellido paterno");
            formulario.append("input").attr("id", "apellidoP-user");
            formulario.append("p").text("Apellido materno");
            formulario.append("input").attr("id", "apellidoM-user");
            formulario.append("p").text("Usuario");
            formulario.append("input").attr("id", "usuario-user");
            formulario.append("p").text("Correo");
            formulario.append("input").attr("id", "correo-user");
            formulario.append("p").text("Teléfono");
            formulario.append("input").attr("id", "telefono-user");
            formulario.append("p").text("Empresa");
            formulario.append("select").attr("id", "id_empresa-user");
            this.llenarSelectEmpresasModal("id_empresa-user");
            formulario.append("br");
            formulario.append("br");
            formulario.append("button")
                .text("Guardar")
                .attr("id", "btn-guardar-user")
                .style("margin-right", "10px");
        }
        llenarSelectEmpresasModal(idSelect) {
            const select = d3.select(`#${idSelect}`);
            console.log(select);
            const empresasArray = Array.from(this.empresas.getEmpresas().values());
            select.selectAll("option").remove();
            select.append("option")
                .attr("selected", true)
                .attr("value", "0")
                .text("Selecciona empresa");
            select.selectAll("option.empresa")
                .data(empresasArray)
                .enter()
                .append("option")
                .attr("class", "empresa")
                .attr("value", d => String(d.id))
                .text(d => d.nombre);
        }
        //Mostrar modal de agregar, editar o eliminar y hacer lo correspondiente
        abrirFormulario(esAgregar, datosExistentesU) {
            d3.select("#titulo-modal-user").text(esAgregar ? "Agregar usuario" : "Editar usuario");
            // Llenar valores
            if (!esAgregar && datosExistentesU) {
                document.getElementById("nombre-user").value = datosExistentesU.nombre;
                document.getElementById("apellidoP-user").value = datosExistentesU.apellidoPaterno;
                document.getElementById("apellidoM-user").value = datosExistentesU.apellidoMaterno;
                document.getElementById("usuario-user").value = datosExistentesU.usuario;
                document.getElementById("correo-user").value = datosExistentesU.correo;
                document.getElementById("telefono-user").value = datosExistentesU.telefono.toString();
                document.getElementById("id_empresa-user").value = datosExistentesU.id_empresa.toString();
            }
            else {
                document.getElementById("nombre-user").value = "";
                document.getElementById("apellidoP-user").value = "";
                document.getElementById("apellidoM-user").value = "";
                document.getElementById("usuario-user").value = "";
                document.getElementById("correo-user").value = "";
                document.getElementById("telefono-user").value = "";
                document.getElementById("id_empresa-user").value = "0";
            }
            // Configurar botón
            document.getElementById("btn-guardar-user").onclick = () => {
                this.guardarUsuario(esAgregar, datosExistentesU);
            };
            this._ventanaFormulario.mostrar();
        }
        guardarUsuario(esAgregar, datosExistentesU) {
            return __awaiter(this, void 0, void 0, function* () {
                const userNuevo = {
                    nombre: document.getElementById("nombre-user").value,
                    apellidoPaterno: document.getElementById("apellidoP-user").value,
                    apellidoMaterno: document.getElementById("apellidoM-user").value,
                    usuario: document.getElementById("usuario-user").value,
                    correo: document.getElementById("correo-user").value,
                    telefono: Number(document.getElementById("telefono-user").value),
                    id_empresa: Number(document.getElementById("id_empresa-user").value),
                };
                if (esAgregar) {
                    const response = yield fetch(`http://localhost:51743/Service1.svc/AgregarUsuario`, {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            Nombre: userNuevo.nombre,
                            APaterno: userNuevo.apellidoPaterno,
                            AMaterno: userNuevo.apellidoPaterno,
                            Usuario: userNuevo.usuario,
                            Id_empresa: userNuevo.id_empresa,
                            Correo: userNuevo.correo,
                            Telefono: userNuevo.telefono
                        })
                    });
                    if (!response.ok) {
                        alert(`No se pudo guardar el usuario: ${response.status} ${response.statusText}`);
                        throw new Error(`Error en la petición: ${response.status} ${response.statusText}`);
                    }
                    const maxId = Math.max(0, ...Array.from(this.usuarios.keys()));
                    userNuevo.id = maxId + 1;
                    this.usuarios.set(userNuevo.id, userNuevo);
                    alert("Usuario guardado correctamente!");
                }
                else if (datosExistentesU) {
                    const datos = {
                        Id: datosExistentesU.id,
                        Nombre: userNuevo.nombre || null,
                        APaterno: userNuevo.apellidoPaterno || null,
                        AMaterno: userNuevo.apellidoMaterno || null,
                        Usuario: userNuevo.usuario || null,
                        Id_empresa: userNuevo.id_empresa || null,
                        Correo: userNuevo.correo || null,
                        Telefono: userNuevo.telefono || null
                    };
                    const response = yield fetch(`http://localhost:51743/Service1.svc/EditarUsuario`, {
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
                    this.usuarios.set(datosExistentesU.id, Object.assign(Object.assign({}, datosExistentesU), userNuevo));
                    alert(`Usuario "${userNuevo.nombre}" editada correctamente!`);
                }
                this.renderTabla(Array.from(this.usuarios.values()));
                this._ventanaFormulario.ocultar();
            });
        }
        abrirConfirmacion(usuario) {
            const confirmacion = this._ventanaConfirmacion._contenido;
            let mensaje = confirmacion.select("p");
            // Si ya existe p, solo actualizamos el texto
            if (!mensaje.empty()) {
                mensaje.text(`¿Estás seguro de que deseas eliminar el usuario "${usuario.nombre}"?`);
            }
            else {
                confirmacion.append("h2").text("Confirmar eliminación");
                confirmacion.append("p")
                    .text(`¿Estás seguro de que deseas eliminar el usuario "${usuario.nombre}"?`)
                    .style("margin-bottom", "20px");
                const botones = confirmacion.append("div").style("display", "flex").style("gap", "10px");
                botones.append("button")
                    .text("Sí, eliminar")
                    .on("click", () => __awaiter(this, void 0, void 0, function* () {
                    try {
                        const response = yield fetch(`http://localhost:51743/Service1.svc/BorrarUsuario/${usuario.id}`, {
                            method: "DELETE"
                        });
                        if (!response.ok) {
                            throw new Error(`Error al borrar: ${response.status}`);
                        }
                        alert(`Usuario eliminado: ${usuario.nombre}`);
                        this.usuarios.delete(usuario.id);
                        this.renderTabla(Array.from(this.usuarios.values()));
                        this._ventanaConfirmacion.ocultar();
                    }
                    catch (error) {
                        alert(`El usuario: ${usuario.nombre} no pudo ser eliminada`);
                        console.log("Error eliminando usuario: ", error);
                    }
                }));
            }
            this._ventanaConfirmacion.mostrar();
        }
        //Controles de busqueda por nombre y empresa, boton de agregar nuevo usuario
        crearControles() {
            const contenedorInput = this._conten
                .append("div")
                .style("display", "flex")
                .style("gap", "10px");
            const select = contenedorInput
                .append("select")
                .attr("id", "select-empresa");
            const inputTexto = contenedorInput
                .append("input")
                .attr("type", "text")
                .attr("placeholder", "Filtrar por nombre");
            const aplicarFiltro = () => {
                const textoBusqueda = inputTexto.property("value") || "";
                const valorEmpresa = Number(select.property("value") || 0);
                this.filtrar(textoBusqueda, valorEmpresa);
            };
            select.on("change", aplicarFiltro);
            inputTexto.on("input", aplicarFiltro);
            contenedorInput.append("img")
                .attr("src", "images/nuevo.svg")
                .attr("width", 30)
                .attr("height", 30)
                .style("cursor", "pointer")
                .style("margin-left", "auto")
                .on("click", () => this.abrirFormulario(true));
        }
        llenarSelectEmpresas() {
            const select = d3.select("select#select-empresa");
            // Obtener todas las empresas desde C_empresas
            const empresasArray = Array.from(this.empresas.getEmpresas().values());
            select.selectAll("option").remove();
            select.append("option")
                .attr("selected", true)
                .attr("value", "0")
                .text("Selecciona empresa");
            select.selectAll("option.empresa")
                .data(empresasArray)
                .enter()
                .append("option")
                .attr("class", "empresa")
                .attr("value", d => String(d.id))
                .text(d => d.nombre);
        }
        filtrar(nombre, idEmpresa) {
            this.usuariosFiltrados = Array.from(this.usuarios.values())
                .filter(u => {
                const coincideNombre = !nombre || u.nombre.toLowerCase().includes(nombre.toLowerCase());
                const coincideEmpresa = !idEmpresa || u.id_empresa === idEmpresa;
                return coincideNombre && coincideEmpresa;
            });
            this.renderTabla(this.usuariosFiltrados);
        }
        //crear tabla base 
        crearTabla() {
            const tabla = this._conten.append("table")
                .attr("id", "tabla-usuarios")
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
            this.crearColumnaOrdenable("Apellido paterno", "apellidoPaterno");
            this.crearColumnaOrdenable("Apellido materno", "apellidoMaterno");
            this.crearColumnaOrdenable("Usuario", "usuario");
            this.crearColumnaOrdenable("Correo", "correo");
            this.crearColumnaOrdenable("Teléfono", "telefono");
            this.crearColumnaOrdenable("Empresa", "id_empresa");
            tabla.append("tbody").attr("id", "tabla-usuarios-body");
        }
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
                .style("line-height", "8px");
            const asc = flechas.append("span")
                .attr("class", `flecha-asc-${campo}`)
                .style("cursor", "pointer")
                .style("font-size", "10px")
                .style("color", "gray")
                .text("▲")
                .on("click", (event, d) => {
                if (this.elementoAntes) {
                    this.elementoAntes.style("color", "gray");
                }
                const datosOrdenados = ordenar(this.usuariosFiltrados, campo, true);
                this.usuariosFiltrados = datosOrdenados;
                this.renderTabla(datosOrdenados);
                var ele = d3.select(event.currentTarget).style("color", "black");
                this.elementoAntes = ele;
            });
            const desc = flechas.append("span")
                .attr("class", `flecha-desc-${campo}`)
                .style("cursor", "pointer")
                .style("font-size", "10px")
                .style("color", "gray")
                .text("▼")
                .on("click", (event, d) => {
                if (this.elementoAntes) {
                    this.elementoAntes.style("color", "gray");
                }
                const datosOrdenados = ordenar(this.usuariosFiltrados, campo, false);
                this.usuariosFiltrados = datosOrdenados;
                this.renderTabla(datosOrdenados);
                var ele = d3.select(event.currentTarget).style("color", "black");
                this.elementoAntes = ele;
            });
        }
        //extraer los datos y verificar que cumpla con la interfaz 
        cargarrrrr() {
            return __awaiter(this, arguments, void 0, function* (recargarJson = true) {
                if (recargarJson) {
                    try {
                        const response = yield fetch("http://localhost:51743/Service1.svc/ObtenerUsuarios");
                        const data = yield response.json();
                        for (let i = 0; i < data.length; i++) {
                            const item = data[i];
                            const userNuevo = {
                                id: item.Id !== undefined && item.Id !== null ? Number(item.Id) : 0,
                                nombre: item.Nombre ? String(item.Nombre) : "",
                                apellidoPaterno: item.APaterno ? String(item.APaterno) : "",
                                apellidoMaterno: item.AMaterno ? String(item.AMaterno) : "",
                                usuario: item.Usuario ? String(item.Usuario) : "",
                                id_empresa: item.Id_empresa !== undefined && item.Id_empresa !== null ? Number(item.Id_empresa) : 0,
                                correo: item.Correo ? String(item.Correo) : "",
                                telefono: item.Telefono !== undefined && item.Telefono !== null ? Number(item.Telefono) : 0
                            };
                            this.usuarios.set(userNuevo.id, userNuevo);
                        }
                    }
                    catch (error) {
                        console.error("Error al cargar o parsear datos.json:", error);
                    }
                    this.renderTabla(Array.from(this.usuarios.values()));
                    this.llenarSelectEmpresas();
                }
            });
        }
        cargar() {
            return __awaiter(this, arguments, void 0, function* (recargarJson = true) {
                if (recargarJson) {
                    try {
                        const response = yield fetch("./datos.json");
                        const data = yield response.json();
                        for (let i = 0; i < data.length; i++) {
                            const item = data[i];
                            const userNuevo = {
                                id: item.id !== undefined && item.id !== null ? Number(item.id) : 0,
                                nombre: item.nombre ? String(item.nombre) : "",
                                apellidoPaterno: item.apellidoPaterno ? String(item.apellidoPaterno) : "",
                                apellidoMaterno: item.apellidoMaterno ? String(item.apellidoMaterno) : "",
                                usuario: item.usuario ? String(item.usuario) : "",
                                id_empresa: item.id_empresa !== undefined && item.id_empresa !== null ? Number(item.id_empresa) : 0,
                                correo: item.correo ? String(item.correo) : "",
                                telefono: item.telefono !== undefined && item.telefono !== null ? Number(item.telefono) : 0
                            };
                            this.usuarios.set(userNuevo.id, userNuevo);
                        }
                    }
                    catch (error) {
                        console.error("Error al cargar o parsear datos.json:", error);
                    }
                    this.usuariosFiltrados = Array.from(this.usuarios.values());
                    this.renderTabla(this.usuariosFiltrados);
                    this.llenarSelectEmpresas();
                }
            });
        }
        //renderizar la tabla al agregar, editar y eliminar
        renderTabla(data) {
            const tbody = d3.select("#tabla-usuarios-body");
            const columnas = ['nombre', 'apellidoPaterno', 'apellidoMaterno', 'usuario', 'correo', 'telefono', 'id_empresa'];
            const filas = tbody.selectAll("tr")
                .data(data, d => d.id)
                .join(enter => {
                const tr = enter.append("tr");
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
                    .on("click", (event, d) => {
                    const usuarioActualizado = this.usuarios.get(d.id);
                    if (usuarioActualizado) {
                        this.abrirFormulario(false, usuarioActualizado);
                    }
                });
                acciones.append("img")
                    .attr("src", "images/eliminar.svg")
                    .attr("width", 20)
                    .attr("height", 20)
                    .style("cursor", "pointer")
                    .on("click", (event, d) => this.abrirConfirmacion(d));
                // Crear celdas de datos
                for (let i = 0; i < columnas.length; i++) {
                    const clave = columnas[i];
                    tr.append("td")
                        .classed(`data-col-${i}`, true)
                        .style("border", "1px solid black")
                        .style("padding", "6px")
                        .text(d => {
                        var _a;
                        if (clave === "id_empresa") {
                            // Mostrar nombre de la empresa
                            const empresa = this.empresas.empresas.get(d.id_empresa);
                            return empresa ? empresa.nombre : "No asignada";
                        }
                        return (_a = d[clave]) !== null && _a !== void 0 ? _a : "—";
                    });
                }
                return tr;
            }, update => {
                for (let i = 0; i < columnas.length; i++) {
                    const clave = columnas[i];
                    update.select(`td.data-col-${i}`)
                        .text(d => {
                        var _a;
                        if (clave === "id_empresa") {
                            const empresa = this.empresas.empresas.get(d.id_empresa);
                            return empresa ? empresa.nombre : "No asignada";
                        }
                        return (_a = d[clave]) !== null && _a !== void 0 ? _a : "—";
                    });
                }
                ;
                return update;
            }, exit => exit.remove());
        }
        abrirPantallaUsuarios() {
            this._ventanaUsuario.mostrar();
        }
        cerrarPantallaUsuarios() {
            this._ventanaUsuario.ocultar();
        }
    }
    usuarios.C_Usuarios = C_Usuarios;
    // funcion para ordenar las columnas de manera ascendente y descendente 
    function ordenar(array, propiedad, asc = true) {
        return array.sort((a, b) => {
            const valorA = a[propiedad];
            const valorB = b[propiedad];
            if (typeof valorA === "string" && typeof valorB === "string") {
                if (asc)
                    return valorA.localeCompare(valorB); // true ascendente
                else
                    return valorB.localeCompare(valorA); // false descendente                 
            }
            if (typeof valorA === "number" && typeof valorB === "number") {
                if (asc)
                    return valorA - valorB;
                else
                    return valorB - valorA;
            }
            if (typeof valorA === "boolean" && typeof valorB === "boolean") {
                if (asc)
                    return Number(valorA) - Number(valorB);
                else
                    return Number(valorB) - Number(valorA);
            }
            if (valorA instanceof Date && valorB instanceof Date) {
                if (asc)
                    return valorA.getTime() - valorB.getTime();
                else
                    return valorB.getTime() - valorA.getTime();
            }
            return 0;
        });
    }
    usuarios.ordenar = ordenar;
    ;
})(usuarios || (usuarios = {}));
//# sourceMappingURL=usuarios.js.map