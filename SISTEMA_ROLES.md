# Sistema de Roles - CineStar

## 📋 Descripción

Sistema de autenticación con tres roles de usuario que controlan las opciones visibles en el Sidebar.

## 👥 Usuarios y Credenciales

### 1. Cliente
- **Email:** `cliente@cinestar.com`
- **Contraseña:** `cliente123`
- **Opciones del Sidebar:**
  - ✅ Inicio
  - ✅ Películas
  - ✅ Boletos

### 2. Cajero
- **Email:** `cajero@cinestar.com`
- **Contraseña:** `cajero123`
- **Opciones del Sidebar:**
  - ✅ Inicio
  - ✅ Películas
  - ✅ Ventas
  - ✅ Funciones

### 3. Administrador
- **Email:** `admin@cinestar.com`
- **Contraseña:** `admin123`
- **Opciones del Sidebar:**
  - ✅ Inicio
  - ✅ Películas
  - ✅ Reportes
  - ✅ Configuración

## 🚀 Funcionamiento

1. **Login**: El usuario ingresa sus credenciales en el componente `IniciarSesion`
2. **Autenticación**: El `AuthContext` verifica las credenciales contra `users.json`
3. **Sesión**: Si es válido, guarda el usuario en el estado y localStorage
4. **Sidebar Dinámico**: El Sidebar filtra las opciones según el rol del usuario
5. **Persistencia**: La sesión se mantiene al recargar la página
6. **Logout**: Al cerrar sesión, se limpia el estado y localStorage

## 📁 Archivos del Sistema

```
src/
├── data/
│   └── users.json                    # Base de datos de usuarios
├── context/
│   └── AuthContext.jsx               # Contexto de autenticación
├── components/
│   ├── IniciarSesion/
│   │   ├── IniciarSesion.jsx        # Login integrado con AuthContext
│   │   └── IniciarSesion.css        # Estilos con mensajes de error
│   └── Sidebar/
│       ├── Sidebar.jsx              # Sidebar con lógica de roles
│       └── Sidebar.css              # Estilos con badge de rol
└── App.jsx                          # App con AuthProvider

```

## 🔧 Uso del AuthContext

### En cualquier componente:

```jsx
import { useAuth } from './context/AuthContext'

function MiComponente() {
  const { user, isAuthenticated, logout, hasRole } = useAuth()

  // Verificar si está autenticado
  if (!isAuthenticated) {
    return <p>Debes iniciar sesión</p>
  }

  // Verificar rol específico
  if (hasRole('Administrador')) {
    // Mostrar opciones de admin
  }

  return (
    <div>
      <h1>Bienvenido {user.nombre}</h1>
      <p>Rol: {user.rol}</p>
      <button onClick={logout}>Cerrar Sesión</button>
    </div>
  )
}
```

## 🎨 Características del Sidebar

- **Filtrado Dinámico**: Solo muestra opciones permitidas para cada rol
- **Badge de Rol**: Muestra el rol del usuario en su perfil
- **Avatar**: Usa el avatar del usuario o uno por defecto
- **Botón de Logout**: Cierra la sesión y redirige al login
- **Colapsable**: Se puede minimizar para ganar espacio

## 📝 Agregar Nuevos Usuarios

Edita `src/data/users.json`:

```json
{
  "users": [
    {
      "id": 4,
      "nombre": "Nuevo Usuario",
      "email": "nuevo@cinestar.com",
      "password": "password123",
      "rol": "Cliente",
      "avatar": null
    }
  ]
}
```

## 📝 Agregar Nuevas Opciones al Sidebar

En `Sidebar.jsx`, agrega el item en `getMenuItemsByRole()`:

```jsx
const allItems = [
  // ... items existentes
  { 
    icon: NuevoIcono, 
    label: 'Nueva Opción', 
    path: '/nueva-ruta', 
    roles: ['Administrador', 'Cajero'] 
  }
]
```

## 🔒 Seguridad

⚠️ **IMPORTANTE**: Este es un sistema de demostración para el frontend.

Para producción deberías:
1. Usar un backend real con base de datos
2. Implementar hash de contraseñas (bcrypt)
3. Usar tokens JWT para autenticación
4. Validar permisos en el servidor
5. Usar HTTPS

## 🎯 Flujo Completo

```
1. Usuario abre la app
2. App verifica si hay sesión en localStorage
3. Si NO hay sesión → Muestra IniciarSesion
4. Usuario ingresa credenciales
5. AuthContext verifica contra users.json
6. Si es válido → Guarda usuario y muestra Home
7. Sidebar filtra opciones según rol
8. Usuario puede cerrar sesión desde el Sidebar
9. Al cerrar sesión → Limpia estado y vuelve al login
```

## 📊 Matriz de Permisos

| Opción         | Cliente | Cajero | Administrador |
|----------------|---------|--------|---------------|
| Inicio         | ✅      | ✅     | ✅            |
| Películas      | ✅      | ✅     | ✅            |
| Boletos        | ✅      | ❌     | ❌            |
| Ventas         | ❌      | ✅     | ❌            |
| Funciones      | ❌      | ✅     | ❌            |
| Reportes       | ❌      | ❌     | ✅            |
| Configuración  | ❌      | ❌     | ✅            |
