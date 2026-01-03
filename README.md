# Gestor de Tareas (Todo List V2)

Una aplicación web moderna y elegante para la gestión de tareas, construida con React, TypeScript y estilizada con Tailwind CSS. Permite a los usuarios organizar su día a día de manera eficiente, manteniendo un registro de sus actividades pendientes y completadas.

## 🚀 Características

- **Gestión de Tareas**: Agrega nuevas tareas fácilmente.
- **Estado de Tareas**: Marca tareas como completadas o pendientes según tu progreso.
- **Filtrado Dinámico**: Visualiza tus tareas por categorías: Todas, Completadas o Pendientes.
- **Estadísticas en Tiempo Real**: Panel informativo con el conteo de tareas totales, completadas y pendientes.
- **Persistencia de Datos**: Las tareas se guardan automáticamente en el navegador (LocalStorage), por lo que no perderás tu información al cerrar la pestaña.
- **Diseño Responsivo**: Interfaz adaptada a dispositivos móviles y de escritorio.
- **Modo Oscuro/Claro**: (Si aplica, o basado en el diseño visto) Diseño limpio y moderno con efectos de vidrio (Glassmorphism).

## 🛠️ Tecnologías Utilizadas

- **React 19**: Biblioteca de JavaScript para construir interfaces de usuario.
- **TypeScript**: Superset de JavaScript que añade tipado estático.
- **Vite**: Entorno de desarrollo ultrarrápido.
- **Tailwind CSS 4**: Framework de utilidades CSS para un diseño rápido y flexible.
- **LocalStorage**: Para almacenamiento de datos del lado del cliente.

## 📦 Instalación y Ejecución

Sigue estos pasos para ejecutar el proyecto en tu entorno local:

1.  **Clonar el repositorio** (si aplica) o descargar los archivos.
2.  **Instalar dependencias**:
    Abre una terminal en la carpeta del proyecto y ejecuta:

    ```bash
    npm install
    ```

3.  **Iniciar el servidor de desarrollo**:

    ```bash
    npm run dev
    ```

    La aplicación estará disponible generalmente en `http://localhost:5173`.

4.  **Construir para producción**:
    Para generar los archivos optimizados para producción:

    ```bash
    npm run build
    ```

## 📂 Estructura del Proyecto

- `src/components`: Componentes reutilizables como `TarjetaTarea` y `TarjetaInformacion`.
- `src/hook`: Hooks personalizados, incluyendo `useLocalStorage` para la persistencia de datos.
- `src/App.tsx`: Componente principal que maneja la lógica de estado y la interfaz de usuario.
- `src/layout.tsx`: Define la estructura base de la aplicación.
