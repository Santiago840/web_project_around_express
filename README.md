# web_project_around_express

## Descripción

WEB_PROJECT_AROUND_EXPRESS es un proyecto de desarrollo backend que consiste en la creación de un servidor utilizando Node.js y Express.js.

El proyecto implementa una API REST que permite consultar información de usuarios y tarjetas mediante diferentes rutas y solicitudes HTTP. Los datos se obtienen de archivos JSON locales, utilizando el módulo File System de Node.js para su lectura.

Su estructura está organizada mediante rutas independientes para facilitar el mantenimiento y la escalabilidad del código.

## Tecnologías y herramientas utilizadas

- **Node.js:** Entorno de ejecución de JavaScript del lado del servidor.
- **Express.js:** Framework utilizado para crear el servidor y gestionar las rutas HTTP.
- **JavaScript:** Lenguaje de programación utilizado en el desarrollo.
- **File System (fs):** Módulo de Node.js para leer archivos locales.
- **Path:** Módulo de Node.js para gestionar y construir rutas de archivos.
- **Nodemon:** Herramienta para reiniciar automáticamente el servidor durante el desarrollo.
- **ESLint:** Herramienta para analizar el código y mantener buenas prácticas de programación.
- **Airbnb JavaScript Style Guide:** Configuración de reglas de estilo para mantener un código consistente.
- **Git y GitHub:** Herramientas para el control de versiones y almacenamiento del proyecto.

## Funcionalidades

- Configuración de un servidor web con Express.
- Implementación de rutas independientes para usuarios y tarjetas.
- Consulta de la lista completa de usuarios.
- Consulta de un usuario específico mediante su ID.
- Lectura de información almacenada en archivos JSON.
- Manejo de errores al acceder a los archivos.
- Respuestas HTTP con códigos de estado adecuados.

## Instalación y ejecución

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/Santiago840/web_project_around_express.git
   ```

2. Acceder al directorio del proyecto:

   ```bash
   cd web_project_around_express
   ```

3. Instalar las dependencias:

   ```bash
   npm install
   ```

4. Iniciar el servidor en modo desarrollo:

   ```bash
   npm run dev
   ```

   También puedes iniciarlo en modo normal:

   ```bash
   npm start
   ```

5. Abrir en el navegador:

   ```text
   http://localhost:3000
   ```

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm start` | Inicia el servidor. |
| `npm run dev` | Inicia el servidor con Nodemon. |
| `npm run lint` | Analiza el código con ESLint. |

## Autor

**Santiago Chavez**

GitHub: [@Santiago840](https://github.com/Santiago840)

---

Proyecto desarrollado como parte del aprendizaje y práctica del desarrollo backend con Node.js y Express.js.
