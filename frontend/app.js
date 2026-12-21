
// Direcciones de los tres microservicios.
const API_USUARIOS = 'http://localhost:3001/api/usuarios';
const API_LIBROS = 'http://localhost:3002/api/libros';
const API_PRESTAMOS = 'http://localhost:3003/api/prestamos';

// Elementos principales de la página.
const mensaje = document.getElementById('mensaje');

// Mostrar mensajes de éxito o error.
function mostrarMensaje(texto, tipo) {
    mensaje.textContent = texto;
    mensaje.className = `mensaje ${tipo}`;

    setTimeout(() => {
        mensaje.className = 'mensaje';
    }, 5000);
}

// Función general para realizar solicitudes a las APIs.
async function solicitarAPI(url, opciones = {}) {
    const respuesta = await fetch(url, {
        ...opciones,
        headers: {
            'Content-Type': 'application/json',
            ...opciones.headers
        }
    });

    const datos = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(datos.mensaje || 'Ocurrió un error en la solicitud.');
    }

    return datos;
}

// Cambiar entre las secciones del menú.
document.querySelectorAll('.menu-btn').forEach(boton => {
    boton.addEventListener('click', () => {
        document.querySelectorAll('.menu-btn').forEach(btn => {
            btn.classList.remove('activo');
        });

        document.querySelectorAll('.seccion').forEach(seccion => {
            seccion.classList.remove('activa');
        });

        boton.classList.add('activo');

        const seccion = document.getElementById(
            boton.dataset.seccion
        );

        seccion.classList.add('activa');

        // Actualizar los datos al abrir cada sección.
        if (boton.dataset.seccion === 'usuarios') {
            cargarUsuarios();
        }

        if (boton.dataset.seccion === 'libros') {
            cargarLibros();
        }

        if (boton.dataset.seccion === 'prestamos') {
            cargarOpcionesPrestamo();
        }

        if (boton.dataset.seccion === 'historial') {
            cargarHistorial();
        }
    });
});

// Registrar un usuario.
document.getElementById('formUsuario').addEventListener('submit', async evento => {
    evento.preventDefault();

    const usuario = {
        nombre: document.getElementById('nombreUsuario').value.trim(),
        cedula: document.getElementById('cedulaUsuario').value.trim(),
        correo: document.getElementById('correoUsuario').value.trim(),
        telefono: document.getElementById('telefonoUsuario').value.trim()
    };

    try {
        await solicitarAPI(API_USUARIOS, {
            method: 'POST',
            body: JSON.stringify(usuario)
        });

        mostrarMensaje('Usuario registrado correctamente.', 'exito');

        evento.target.reset();
        cargarUsuarios();

    } catch (error) {
        mostrarMensaje(error.message, 'error');
    }
});

// Consultar y mostrar los usuarios registrados.
async function cargarUsuarios() {
    const contenedor = document.getElementById('listaUsuarios');

    try {
        const usuarios = await solicitarAPI(API_USUARIOS);

        contenedor.innerHTML = '';

        if (usuarios.length === 0) {
            contenedor.textContent = 'No existen usuarios registrados.';
            return;
        }

        usuarios.forEach(usuario => {
            const tarjeta = document.createElement('div');
            tarjeta.className = 'tarjeta';

            const nombre = document.createElement('strong');
            nombre.textContent = usuario.nombre;

            const cedula = document.createElement('p');
            cedula.textContent = `Cédula: ${usuario.cedula}`;

            const correo = document.createElement('p');
            correo.textContent = `Correo: ${usuario.correo}`;

            const telefono = document.createElement('p');
            telefono.textContent = `Teléfono: ${usuario.telefono}`;

            tarjeta.append(nombre, cedula, correo, telefono);
            contenedor.appendChild(tarjeta);
        });

    } catch (error) {
        mostrarMensaje(error.message, 'error');
    }
}

// Registrar un libro.
document.getElementById('formLibro').addEventListener('submit', async evento => {
    evento.preventDefault();

    const libro = {
        titulo: document.getElementById('tituloLibro').value.trim(),
        autor: document.getElementById('autorLibro').value.trim(),
        isbn: document.getElementById('isbnLibro').value.trim(),
        categoria: document.getElementById('categoriaLibro').value.trim()
    };

    try {
        await solicitarAPI(API_LIBROS, {
            method: 'POST',
            body: JSON.stringify(libro)
        });

        mostrarMensaje('Libro registrado correctamente.', 'exito');

        evento.target.reset();
        cargarLibros();

    } catch (error) {
        mostrarMensaje(error.message, 'error');
    }
});

// Consultar y mostrar los libros disponibles.
async function cargarLibros() {
    const contenedor = document.getElementById('listaLibros');

    try {
        const libros = await solicitarAPI(`${API_LIBROS}/disponibles`);

        contenedor.innerHTML = '';

        if (libros.length === 0) {
            contenedor.textContent = 'No hay libros disponibles.';
            return;
        }

        libros.forEach(libro => {
            const tarjeta = document.createElement('div');
            tarjeta.className = 'tarjeta';

            const titulo = document.createElement('strong');
            titulo.textContent = libro.titulo;

            const autor = document.createElement('p');
            autor.textContent = `Autor: ${libro.autor}`;

            const isbn = document.createElement('p');
            isbn.textContent = `ISBN: ${libro.isbn}`;

            const categoria = document.createElement('p');
            categoria.textContent = `Categoría: ${libro.categoria}`;

            const estado = document.createElement('p');
            estado.textContent = 'Disponible';
            estado.className = 'disponible';

            tarjeta.append(titulo, autor, isbn, categoria, estado);
            contenedor.appendChild(tarjeta);
        });

    } catch (error) {
        mostrarMensaje(error.message, 'error');
    }
}

// Cargar usuarios y libros en el formulario de préstamos.
async function cargarOpcionesPrestamo() {
    const selectorUsuarios = document.getElementById('usuarioPrestamo');
    const selectorLibros = document.getElementById('libroPrestamo');

    try {
        const [usuarios, libros] = await Promise.all([
            solicitarAPI(API_USUARIOS),
            solicitarAPI(`${API_LIBROS}/disponibles`)
        ]);

        selectorUsuarios.innerHTML =
            '<option value="">Seleccione un usuario</option>';

        selectorLibros.innerHTML =
            '<option value="">Seleccione un libro</option>';

        usuarios.forEach(usuario => {
            const opcion = document.createElement('option');
            opcion.value = usuario._id;
            opcion.textContent = `${usuario.nombre} - ${usuario.cedula}`;
            selectorUsuarios.appendChild(opcion);
        });

        libros.forEach(libro => {
            const opcion = document.createElement('option');
            opcion.value = libro._id;
            opcion.textContent = `${libro.titulo} - ${libro.autor}`;
            selectorLibros.appendChild(opcion);
        });

    } catch (error) {
        mostrarMensaje(error.message, 'error');
    }
}

// Registrar un préstamo.
document.getElementById('formPrestamo').addEventListener('submit', async evento => {
    evento.preventDefault();

    const prestamo = {
        usuarioId: document.getElementById('usuarioPrestamo').value,
        libroId: document.getElementById('libroPrestamo').value,
        fechaDevolucion: document.getElementById('fechaDevolucion').value
    };

    try {
        await solicitarAPI(API_PRESTAMOS, {
            method: 'POST',
            body: JSON.stringify(prestamo)
        });

        mostrarMensaje('Préstamo registrado correctamente.', 'exito');

        evento.target.reset();
        cargarOpcionesPrestamo();

    } catch (error) {
        mostrarMensaje(error.message, 'error');
    }
});

// Consultar y mostrar el historial de préstamos.
async function cargarHistorial() {
    const contenedor = document.getElementById('listaPrestamos');

    try {
        const prestamos = await solicitarAPI(API_PRESTAMOS);

        contenedor.innerHTML = '';

        if (prestamos.length === 0) {
            contenedor.textContent = 'No existen préstamos registrados.';
            return;
        }

        prestamos.forEach(prestamo => {
            const tarjeta = document.createElement('div');
            tarjeta.className = 'tarjeta';

            const usuario = document.createElement('p');
            usuario.textContent = `ID del usuario: ${prestamo.usuarioId}`;

            const libro = document.createElement('p');
            libro.textContent = `ID del libro: ${prestamo.libroId}`;

            const fecha = document.createElement('p');
            fecha.textContent =
                `Fecha de devolución: ${new Date(prestamo.fechaDevolucion).toLocaleDateString('es-EC')}`;

            const estado = document.createElement('p');
            estado.textContent = `Estado: ${prestamo.estado}`;

            estado.className = prestamo.estado === 'Devuelto'
                ? 'estado-devuelto'
                : 'estado-prestado';

            tarjeta.append(usuario, libro, fecha, estado);

            // Mostrar botón de devolución solo para préstamos activos.
            if (prestamo.estado === 'Prestado') {
                const boton = document.createElement('button');

                boton.textContent = 'Registrar devolución';

                boton.addEventListener('click', () => {
                    devolverLibro(prestamo._id);
                });

                tarjeta.appendChild(boton);
            }

            contenedor.appendChild(tarjeta);
        });

    } catch (error) {
        mostrarMensaje(error.message, 'error');
    }
}

// Registrar la devolución desde la página web.
async function devolverLibro(id) {
    const confirmar = confirm(
        '¿Está seguro de registrar la devolución de este libro?'
    );

    if (!confirmar) return;

    try {
        await solicitarAPI(`${API_PRESTAMOS}/${id}/devolver`, {
            method: 'PATCH'
        });

        mostrarMensaje('Devolución registrada correctamente.', 'exito');

        cargarHistorial();

    } catch (error) {
        mostrarMensaje(error.message, 'error');
    }
}

// Botón para actualizar manualmente el historial.
document.getElementById('btnActualizarHistorial').addEventListener(
    'click',
    cargarHistorial
);

// Cargar la información inicial de la aplicación.
cargarUsuarios();
