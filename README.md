# Proyecto Básico con Express.js

Este es un proyecto de backend simple creado con Node.js y Express.js que sirve como una plantilla básica para una API REST.

## Descripción

El servidor expone dos conjuntos de rutas (endpoints) para gestionar "usuarios" y "tareas". Actualmente, estas rutas solo devuelven mensajes de texto como respuesta, pero están estructuradas de una manera modular y escalable, separando la lógica de las rutas en diferentes archivos.

## Características

*   **Servidor Express**: Configuración básica de un servidor Express.
*   **Estructura Modular**: Las rutas están organizadas en la carpeta `src/routes`.
*   **Middleware**: Utiliza `express.json()` para poder recibir cuerpos de petición en formato JSON.
*   **Scripts de NPM**: Incluye scripts para iniciar el servidor en modo producción y desarrollo.

### Rutas Disponibles

#### Usuarios (`/users`)
*   `GET /`: Devuelve un mensaje indicando que se listarán los usuarios.
*   `POST /`: Devuelve un mensaje indicando que se creará un usuario.
*   `PUT /`: Devuelve un mensaje indicando que se actualizará un usuario.
*   `DELETE /`: Devuelve un mensaje indicando que se eliminará un usuario.

#### Tareas (`/tasks`)
*   `GET /`: Devuelve un mensaje indicando que se listarán las tareas.
*   `POST /`: Devuelve un mensaje indicando que se creará una tarea.
*   `PUT /`: Devuelve un mensaje indicando que se actualizará una tarea.
*   `DELETE /`: Devuelve un mensaje indicando que se eliminará una tarea.

## Instalación y Uso

1.  **Instalar dependencias**
    Navega a la carpeta raíz del proyecto y ejecuta:
    ```bash
    npm install
    ```
2.  **Iniciar el servidor**
    *   Para modo de desarrollo (con reinicio automático gracias a `nodemon`):
        ```bash
        npm run dev
        ```
    *   Para modo de producción:
        ```bash
        npm start
        ```
El servidor se iniciará y estará escuchando en `http://localhost:3000`.