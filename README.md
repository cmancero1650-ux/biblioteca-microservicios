# Sistema de Biblioteca con Arquitectura de Microservicios

## 1. Descripción del proyecto

El Sistema de Biblioteca es una aplicación web desarrollada con arquitectura de microservicios. Su finalidad es facilitar la gestión de usuarios, libros y préstamos mediante servicios independientes que se comunican a través de API REST.

El sistema permite registrar usuarios, administrar libros disponibles, realizar préstamos, consultar el historial y registrar las devoluciones.

## 2. Objetivo

Desarrollar una aplicación web basada en microservicios que permita gestionar las operaciones principales de una biblioteca, aplicando la separación de responsabilidades y la comunicación entre servicios.

## 3. Arquitectura del sistema

El proyecto está compuesto por tres microservicios independientes y un frontend web.

### Microservicio de Usuarios
- Registrar usuarios.
- Consultar usuarios registrados.
- Validar la existencia de usuarios para realizar préstamos.

**Puerto:** 3001

**Ruta principal:** `/api/usuarios`

### Microservicio de Libros
- Registrar libros.
- Consultar libros disponibles.
- Consultar un libro por su identificador.
- Actualizar la disponibilidad de los libros.

**Puerto:** 3002

**Ruta principal:** `/api/libros`

### Microservicio de Préstamos
- Registrar préstamos.
- Consultar el historial de préstamos.
- Validar la existencia del usuario.
- Verificar la disponibilidad del libro.
- Actualizar la disponibilidad del libro al realizar un préstamo.
- Registrar la devolución y habilitar nuevamente el libro.

**Puerto:** 3003

**Ruta principal:** `/api/prestamos`

## 4. Tecnologías utilizadas

- **Node.js:** entorno de ejecución de JavaScript.
- **Express:** desarrollo de las API REST.
- **MongoDB Atlas:** almacenamiento de información.
- **Mongoose:** conexión y administración de datos.
- **Axios:** comunicación entre microservicios.
- **HTML:** estructura del frontend.
- **CSS:** diseño e interfaz visual.
- **JavaScript:** funcionalidad e integración con las API.
- **Visual Studio Code:** entorno de desarrollo.
- **Postman:** pruebas de los servicios.
- **Git y GitHub:** control de versiones y alojamiento del código.

## 5. Estructura del proyecto

```text
biblioteca-microservicios/
│
├── frontend/
│   ├── index.html
│   ├── styles.css
│   └── app.js
│
├── usuarios-service/
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   └── routes/
│   ├── server.js
│   └── .env
│
├── libros-service/
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   └── routes/
│   ├── server.js
│   └── .env
│
├── prestamos-service/
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   └── routes/
│   ├── server.js
│   └── .env
│
└── .gitignore
```

## 6. Comunicación entre microservicios

Cuando se registra un préstamo, el microservicio de Préstamos realiza las siguientes operaciones:

1. Recibe los datos del préstamo.
2. Consulta el microservicio de Usuarios para comprobar que el usuario exista.
3. Consulta el microservicio de Libros para comprobar que el libro esté disponible.
4. Actualiza la disponibilidad del libro.
5. Registra el préstamo en su propia base de datos.

Cuando se registra una devolución, el sistema cambia el estado del préstamo a «Devuelto» y actualiza la disponibilidad del libro.

## 7. Configuración y ejecución

### Requisitos previos

- Node.js y npm instalados.
- MongoDB Atlas configurado.
- Visual Studio Code.
- Navegador web.

### Configurar las variables de entorno

Cada microservicio debe contar con su propio archivo `.env`, con el puerto correspondiente y la URI de conexión a su base de datos MongoDB Atlas.

Ejemplo para Usuarios:

```env
PORT=3001
MONGODB_URI=TU_URI_DE_MONGODB
```

Para Libros se utiliza el puerto `3002` y para Préstamos el puerto `3003`. Cada servicio debe utilizar su propia base de datos.

**Importante:** No se deben publicar las credenciales ni los archivos `.env` en GitHub.

### Instalar dependencias

Desde la terminal, ingresar a cada carpeta de microservicio y ejecutar:

```bash
npm install
```

### Iniciar los microservicios

Abrir una terminal para cada servicio y ejecutar:

**Usuarios:**

```bash
cd usuarios-service
npx nodemon server.js
```

**Libros:**

```bash
cd libros-service
npx nodemon server.js
```

**Préstamos:**

```bash
cd prestamos-service
npx nodemon server.js
```

Los tres servicios deben permanecer activos mientras se utiliza la aplicación.

### Ejecutar el frontend

Abrir la carpeta `frontend` en Visual Studio Code y ejecutar `index.html` mediante la extensión Live Server.

## 8. Pruebas realizadas

Se realizaron pruebas utilizando Postman para verificar el funcionamiento de las API:

- Registro y consulta de usuarios.
- Registro y consulta de libros.
- Consulta de libros disponibles.
- Validación de usuarios antes de realizar préstamos.
- Validación de disponibilidad de libros.
- Registro de préstamos.
- Consulta del historial de préstamos.
- Registro de devoluciones y actualización de disponibilidad.

También se comprobó el funcionamiento de la interfaz web y su comunicación con los microservicios.

## 9. Repositorio del proyecto

El código fuente se encuentra alojado en GitHub:

https://github.com/cmancero1650-ux/biblioteca-microservicios

## 10. Conclusión

El desarrollo de este sistema permitió aplicar los conceptos de arquitectura de microservicios mediante la separación de las funciones de usuarios, libros y préstamos. La comunicación entre los servicios permite validar las operaciones y mantener actualizada la información de la biblioteca desde una interfaz web.