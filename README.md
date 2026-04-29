# Real Estate Management Frontend

Aplicación frontend para la gestión de usuarios y ventas de inmuebles.  
Desarrollada con **React**, **TypeScript**, **Vite** y **Tailwind CSS**.

Este proyecto se conecta al backend mediante API REST y permite autenticación, visualización de métricas, administración de usuarios y gestión de ventas inmobiliarias.

---

# Tecnologías utilizadas

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router DOM
- Axios

---

# Funcionalidades

## Autenticación

- Inicio de sesión
- Registro de usuarios
- Almacenamiento de token JWT
- Rutas protegidas
- Cierre de sesión

## Dashboard

- Total de usuarios
- Total de ventas registradas
- Total de inmuebles disponibles

## Módulo de Usuarios

- Listar usuarios
- Ver detalle
- Crear usuario
- Editar usuario
- Eliminar usuario
- Modal de confirmación personalizado

## Módulo de Inmuebles

- Listar ventas
- Filtrar por estado
- Ver detalle
- Crear venta
- Editar venta
- Eliminar venta
- Modal de confirmación personalizado

---

# Estructura del proyecto

```txt
src/
│── components/
│   └── ui/
│
│── layouts/
│
│── pages/
│
│── routes/
│
│── services/
│
│── types/
│   ├── user/
│   └── house/
│
│── App.tsx
│── main.tsx
```

Instalación y ejecución

1. Clonar el repositorio
   git clone URL_DEL_REPOSITORIO
2. Entrar en la carpeta del proyecto
   cd frontend
3. Instalar dependencias
   npm install
4. Crear archivo de variables de entorno

Crear archivo .env en la raíz del proyecto:

VITE_API_URL=http://localhost:3000/api 5. Ejecutar proyecto en desarrollo
npm run dev

La aplicación abrirá en:

http://localhost:5173
