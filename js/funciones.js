let lisart = [];


const inicializarApp = () => {

    lisart.push(new Articulo(101, "Paracetamol 500mg", "Laboratorio Chile", "Venta Libre", "Analgesia", 150, "Droguería Alfa", "2027-12-01", 1500, "Casa Central"));
    lisart.push(new Articulo(102, "Amoxicilina 1g", "Andrómaco", "Bajo Receta", "Antibióticos", 45, "Provephil LTDA", "2026-08-15", 8990, "Sucursal Norte"));
    lisart.push(new Articulo(103, "Ketoprofeno Gel", "Bagó", "Venta Libre", "Analgesia", 15, "Laboratorio Central", "2028-03-20", 4320, "Sucursal Oriente"));
    
    listarArticulos();
};

const limpiarFormulario = () => {
    document.getElementById("txtcod").value = "";
    document.getElementById("txtnom").value = "";
    document.getElementById("txtlab").value = "";
    document.getElementById("oprec1").checked = true;
    document.getElementById("cbocat").value = "";
    document.getElementById("txtsto").value = "";
    document.getElementById("cbopro").value = "";
    document.getElementById("txtfec").value = "";
    document.getElementById("txtpre").value = "";
    document.getElementById("cbosuc").value = "";
    

    document.getElementById("txtcod").focus();
};

const actualizarEstadisticas = () => {
    let cantidad = lisart.length;
    let suma = 0;
    
    for (let i = 0; i < cantidad; i++) {
        suma += Number(lisart[i].precio);
    }
    
    let promedio = cantidad > 0 ? (suma / cantidad) : 0;

    document.getElementById("statCantidad").innerText = cantidad;
    document.getElementById("statSuma").innerText = `$${suma.toLocaleString('es-CL')}`;
    document.getElementById("statPromedio").innerText = `$${Math.round(promedio).toLocaleString('es-CL')}`;
};

const listarArticulos = () => {
    let filas = "";
    for (let i = 0; i < lisart.length; i++) {
        let art = lisart[i];
        

        let stockCelda = "";
        if (art.stock < 50) {
            stockCelda = `<td class="text-danger fw-bold">${art.stock} <span class="badge bg-danger">¡Bajo!</span></td>`;
        } else {
            stockCelda = `<td class="text-success fw-bold">${art.stock}</td>`;
        }

        filas += `
            <tr class="text-center align-middle">
                <td><strong>${art.codigo}</strong></td>
                <td>${art.nombre}</td>
                <td>${art.laboratorio}</td>
                <td><span class="badge ${art.receta === 'Bajo Receta' ? 'bg-danger' : 'bg-success'}">${art.receta}</span></td>
                <td>${art.categoria}</td>
                ${stockCelda}
                <td>${art.proveedor}</td>
                <td>${art.fechaVencimiento}</td>
                <td>$${art.precio.toLocaleString('es-CL')}</td>
                <td>${art.sucursal}</td>
            </tr>
        `;
    }
    document.getElementById("tabladedatos").innerHTML = filas;
    actualizarEstadisticas();
};


const consultarArticulo = () => {
    let c = document.getElementById("txtcod").value;
    if (c.trim().length === 0) {
        alert("Digite Un Código Para Consultar!!");
    } else {
        let sw = 0;
        let encontrado = null;
        for (let i = 0; i < lisart.length; i++) {
            if (Number(c) === lisart[i].codigo) {
                sw = 1;
                encontrado = lisart[i];
                break;
            }
        }

        let msg = "";
        if (sw === 0) {
            msg = `
            <div class="mt-3 alert alert-warning alert-dismissible fade show" role="alert">
                <strong>Artículo (${c}) No Encontrado!</strong> Puede ingresar sus datos para registrarlo.
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>
            `;
            limpiarFormulario();
            document.getElementById("txtcod").value = c;
        } else if (sw === 1) {
            msg = `
            <div class="mt-3 alert alert-success alert-dismissible fade show" role="alert">
                <strong>Artículo (${c}) Encontrado!</strong> Datos cargados en el formulario.
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>
            `;
            document.getElementById("txtnom").value = encontrado.nombre;
            document.getElementById("txtlab").value = encontrado.laboratorio;
            
            if (encontrado.receta === "Bajo Receta") {
                document.getElementById("oprec1").checked = true;
            } else {
                document.getElementById("oprec2").checked = true;
            }
            
            document.getElementById("cbocat").value = encontrado.categoria;
            document.getElementById("txtsto").value = encontrado.stock;
            document.getElementById("cbopro").value = encontrado.proveedor;
            document.getElementById("txtfec").value = encontrado.fechaVencimiento;
            document.getElementById("txtpre").value = encontrado.precio;
            document.getElementById("cbosuc").value = encontrado.sucursal;
        }
        document.getElementById("mensajes").innerHTML = msg;
    }
};


const registrarArticulo = () => {
    let c = document.getElementById("txtcod").value;
    let n = document.getElementById("txtnom").value;
    let l = document.getElementById("txtlab").value;
    let r = document.getElementById("oprec1").checked ? "Bajo Receta" : "Venta Libre";
    let cat = document.getElementById("cbocat").value;
    let s = document.getElementById("txtsto").value;
    let p = document.getElementById("cbopro").value;
    let f = document.getElementById("txtfec").value;
    let pre = document.getElementById("txtpre").value;
    let suc = document.getElementById("cbosuc").value;

    let errores = "";

    if (c.trim().length === 0) {
        errores += "El Código No Debe Quedar En Blanco.\n";
    } else {
        for (let i = 0; i < lisart.length; i++) {
            if (Number(c) === lisart[i].codigo) {
                errores += `El Código (${c}) ya está registrado.\n`;
                break;
            }
        }
    }

    if (n.trim().length === 0) errores += "El Nombre No Debe Quedar En Blanco.\n";
    if (l.trim().length === 0) errores += "El Laboratorio No Debe Quedar En Blanco.\n";
    if (cat === "") errores += "Seleccione una Categoría.\n";
    if (s.trim().length === 0 || Number(s) < 0) errores += "Ingrese un Stock válido (mínimo 0).\n";
    if (p === "") errores += "Seleccione un Proveedor.\n";
    
    if (f === "") {
        errores += "Seleccione una Fecha de Vencimiento.\n";
    } else {
        let fechaIngresada = new Date(f + "T00:00:00");
        let hoy = new Date();
        hoy.setHours(0,0,0,0);
        
        if (fechaIngresada < hoy) {
            errores += "La Fecha de Vencimiento no puede ser menor al día de hoy (Medicamento Vencido).\n";
        }
    }
    
    if (pre.trim().length === 0 || Number(pre) <= 0) errores += "Ingrese un Precio válido.\n";
    if (suc === "") errores += "Seleccione una Sucursal.\n";

    if (errores !== "") {
        alert(errores);
    } else {
        let nuevo = new Articulo(Number(c), n, l, r, cat, Number(s), p, f, Number(pre), suc);
        lisart.push(nuevo);
        
        document.getElementById("mensajes").innerHTML = `
            <div class="mt-3 alert alert-success alert-dismissible fade show" role="alert">
                <strong>¡Registro Exitoso!</strong> El medicamento fue guardado correctamente.
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>
        `;
        listarArticulos();
        limpiarFormulario();
    }
};

const modificarArticulo = () => {
    let c = document.getElementById("txtcod").value;
    let n = document.getElementById("txtnom").value;
    let l = document.getElementById("txtlab").value;
    let r = document.getElementById("oprec1").checked ? "Bajo Receta" : "Venta Libre";
    let cat = document.getElementById("cbocat").value;
    let s = document.getElementById("txtsto").value;
    let p = document.getElementById("cbopro").value;
    let f = document.getElementById("txtfec").value;
    let pre = document.getElementById("txtpre").value;
    let suc = document.getElementById("cbosuc").value;

    if (c.trim().length === 0) {
        alert("Escriba un código válido para modificar.");
        return;
    }

    let sw = 0;
    for (let i = 0; i < lisart.length; i++) {
        if (Number(c) === lisart[i].codigo) {
            let x = confirm(`¿Está seguro que desea modificar el artículo (${c})?`);
            if (x) {
                sw = 1;
                lisart[i].nombre = n;
                lisart[i].laboratorio = l;
                lisart[i].receta = r;
                lisart[i].categoria = cat;
                lisart[i].stock = Number(s);
                lisart[i].proveedor = p;
                lisart[i].fechaVencimiento = f;
                lisart[i].precio = Number(pre);
                lisart[i].sucursal = suc;
            } else {
                sw = 2;
            }
            break;
        }
    }

    if (sw === 1) {
        document.getElementById("mensajes").innerHTML = `
            <div class="mt-3 alert alert-success alert-dismissible fade show" role="alert">
                <strong>¡Modificado!</strong> Datos del artículo actualizados.
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>`;
        listarArticulos();
        limpiarFormulario();
    } else if (sw === 0) {
        alert("El código del artículo no existe.");
    }
};


const eliminarArticulo = () => {
    let c = document.getElementById("txtcod").value;
    if (c.trim().length === 0) {
        alert("Digite un código para eliminar.");
        return;
    }

    let sw = 0;
    for (let i = 0; i < lisart.length; i++) {
        if (Number(c) === lisart[i].codigo) {
            let x = confirm(`¿De verdad desea eliminar el artículo (${c})?`);
            if (x) {
                sw = 1;
                lisart.splice(i, 1);
            } else {
                sw = 2;
            }
            break;
        }
    }

    if (sw === 1) {
        document.getElementById("mensajes").innerHTML = `
            <div class="mt-3 alert alert-danger alert-dismissible fade show" role="alert">
                <strong>¡Eliminado!</strong> El artículo ha sido removido.
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>`;
        listarArticulos();
        limpiarFormulario();
    }
};