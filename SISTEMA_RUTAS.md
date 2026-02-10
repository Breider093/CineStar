# Sistema de Rutas - CineStar

## 📋 Descripción

Sistema completo de rutas usando **React Router v6** con protección por roles y navegación dinámica.

## 📦 Instalación

```bash
npm install react-router-dom
```

## 🗺️ Mapa de Rutas

### Rutas Públicas (No requieren autenticación)
| Ruta | Componente | Descripción |
|------|-----------|-------------|
| `/` | Redirect → `/login` | Ruta raíz |
| `/login` | IniciarSesion | Pantalla de inicio de sesión |
| `/registro` | Registro | Pantalla de registro |

### Rutas para Clientes
| Ruta | Componente | Descripción |
|------|-----------|-------------|
| `/home` | Home | Dashboard principal del cliente |
| `/peliculas` | Peliculas | Catálogo de películas |
| `/boletos` | Boletos | Gestión de boletos del cliente |

### Rutas para Cajeros
| Ruta | Componente | Descripción |
|------|-----------|-------------|
| `/cajero` | CajeroHome | Dashboard principal del cajero |
| `/peliculas` | Peliculas | Catálogo de películas |
| `/ventas` | Ventas | Gestión de ventas |
| `/funciones` | Funciones | Gestión de funciones |

### Rutas para Administradores
| Ruta | Componente | Descripción |
|------|-----------|-------------|
| `/admin` | AdministradorHome | Dashboard principal del admin |
| `/peliculas` | Peliculas | Gestión de películas |
| `/admin/cajeros` | Cajeros | Gestión de cajeros |
| `/admin/reportes` | Reportes | Reportes del sistema |
| `/funciones` | Funciones | Gestión de funciones |
| `/configuracion` | Configuracion | Configuración del sistema |

## 🔒 Protección de Rutas

### ProtectedRoute
Componente que protege rutas que requieren autenticación y roles específicos.

```jsx
<Route path="/admin" element={
  <ProtectedRoute allowedRoles={['Administrador']}>
    <AdministradorHome />
  </ProtectedRoute>
} />
```

**Características:**
- Verifica si el usuario está autenticado
- Verifica si el usuario tiene el rol permitido
- Redirige al login si no está autenticado
- Redirige a su dashboard si no tiene permisos

### PublicRoute
Componente para rutas públicas que redirige si ya está autenticado.

```jsx
<Route path="/login" element={
  <PublicRoute>
    <IniciarSesion />
  </PublicRoute>
} />
```

**Características:**
- Permite acceso solo si NO está autenticado
- Redirige al dashboard correspondiente si ya está autenticado

## 📁 Estructura de Archivos

```
src/
├── routes/
│   ├── ProtectedRoute.jsx       # ✅ NUEVO - Rutas protegidas
│   └── PublicRoute.jsx          # ✅ NUEVO - Rutas públicas
├── pages/
│   ├── Peliculas/
│   │   ├── Peliculas.jsx        # ✅ NUEVO
│   │   └── Peliculas.css        # ✅ NUEVO
│   ├── Cajeros/
│   │   └── Cajeros.jsx          # ✅ NUEVO
│   ├── Reportes/
│   │   └── Reportes.jsx         # ✅ NUEVO
│   ├── Funciones/
│   │   └── Funciones.jsx        # ✅ NUEVO
│   ├── Configuracion/
│   │   └── Configuracion.jsx    # ✅ NUEVO
│   ├── Boletos/
│   │   └── Boletos.jsx          # ✅ NUEVO
│   └── Ventas/
│       └── Ventas.jsx           # ✅ NUEVO
├── components/
│   ├── CajeroHome/
│   │   ├── CajeroHome.jsx       # ✅ NUEVO
│   │   └── CajeroHome.css       # ✅ NUEVO
│   ├── Sidebar/
│   │   └── Sidebar.jsx          # ✅ MODIFICADO - Usa React Router
│   ├── IniciarSesion/
│   │   └── IniciarSesion.jsx    # ✅ MODIFICADO - Usa useNavigate
│   └── Registro/
│       └── Registro.jsx         # ✅ MODIFICADO - Usa useNavigate
└── App.jsx                      # ✅ MODIFICADO - Implementa rutas
```

## 🔄 Flujo de Navegación

### 1. Usuario No Autenticado
```
Usuario accede a cualquier ruta
    ↓
¿Está autenticado?
    ↓ NO
Redirige a /login
    ↓
Usuario ingresa credenciales
    ↓
Login exitoso
    ↓
Redirige según rol:
  - Admin → /admin
  - Cajero → /cajero
  - Cliente → /home
```

### 2. Usuario Autenticado
```
Usuario hace clic en opción del Sidebar
    ↓
React Router navega a la ruta
    ↓
ProtectedRoute verifica permisos
    ↓
¿Tiene el rol permitido?
    ↓ SÍ
Muestra el componente
    ↓ NO
Redirige a su dashboard
```

### 3. Logout
```
Usuario hace clic en "Cerrar Sesión"
    ↓
AuthContext limpia el estado
    ↓
localStorage se limpia
    ↓
navigate('/login')
    ↓
Muestra pantalla de login
```

## 💻 Uso de Navegación

### En Componentes Funcionales

```jsx
import { useNavigate } from 'react-router-dom'

function MiComponente() {
  const navigate = useNavigate()

  const handleClick = () => {
    navigate('/peliculas')
  }

  return <button onClick={handleClick}>Ir a Películas</button>
}
```

### Con Link Component

```jsx
import { Link } from 'react-router-dom'

function MiComponente() {
  return (
    <Link to="/peliculas" className="mi-link">
      Ver Películas
    </Link>
  )
}
```

### Navegación Programática con Estado

```jsx
navigate('/peliculas', { 
  state: { from: 'dashboard' } 
})
```

## 🎯 Redirecciones Automáticas

### Según Rol del Usuario

```jsx
// En ProtectedRoute.jsx
if (user?.rol === 'Administrador') {
  return <Navigate to="/admin" replace />
} else if (user?.rol === 'Cajero') {
  return <Navigate to="/cajero" replace />
} else {
  return <Navigate to="/home" replace />
}
```

### En Login Exitoso

```jsx
// En IniciarSesion.jsx
if (result.success) {
  if (result.user.rol === 'Administrador') {
    navigate('/admin')
  } else if (result.user.rol === 'Cajero') {
    navigate('/cajero')
  } else {
    navigate('/home')
  }
}
```

## 🔧 Configuración en App.jsx

```jsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <SidebarProvider>
          <Routes>
            {/* Rutas públicas */}
            <Route path="/login" element={<PublicRoute><IniciarSesion /></PublicRoute>} />
            
            {/* Rutas protegidas */}
            <Route path="/admin" element={
              <ProtectedRoute allowedRoles={['Administrador']}>
                <AdministradorHome />
              </ProtectedRoute>
            } />
            
            {/* Ruta por defecto */}
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </SidebarProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
```

## 🎨 Sidebar con Navegación

El Sidebar ahora usa `Link` de React Router:

```jsx
import { Link } from 'react-router-dom'

<Link to="/peliculas" className="sidebar-nav-item">
  <Film size={20} />
  <span>Películas</span>
</Link>
```

## 📊 Matriz de Permisos por Ruta

| Ruta | Cliente | Cajero | Admin | Público |
|------|---------|--------|-------|---------|
| `/login` | ❌ | ❌ | ❌ | ✅ |
| `/registro` | ❌ | ❌ | ❌ | ✅ |
| `/home` | ✅ | ❌ | ❌ | ❌ |
| `/boletos` | ✅ | ❌ | ❌ | ❌ |
| `/cajero` | ❌ | ✅ | ❌ | ❌ |
| `/ventas` | ❌ | ✅ | ❌ | ❌ |
| `/admin` | ❌ | ❌ | ✅ | ❌ |
| `/admin/cajeros` | ❌ | ❌ | ✅ | ❌ |
| `/admin/reportes` | ❌ | ❌ | ✅ | ❌ |
| `/configuracion` | ❌ | ❌ | ✅ | ❌ |
| `/peliculas` | ✅ | ✅ | ✅ | ❌ |
| `/funciones` | ❌ | ✅ | ✅ | ❌ |

## 🚀 Agregar Nuevas Rutas

### 1. Crear el Componente de la Página

```jsx
// src/pages/MiPagina/MiPagina.jsx
import { useSidebar } from '../../context/SidebarContext'
import Sidebar from '../../components/Sidebar/Sidebar'
import NavbarAdmin from '../../components/NavbarAdmin/NavbarAdmin'

function MiPagina() {
  const { isCollapsed } = useSidebar()

  return (
    <div className={`page-container ${isCollapsed ? 'sidebar-collapsed' : ''}`}>
      <Sidebar />
      <NavbarAdmin />
      <main className="page-content">
        <h1>Mi Página</h1>
      </main>
    </div>
  )
}

export default MiPagina
```

### 2. Agregar la Ruta en App.jsx

```jsx
import MiPagina from './pages/MiPagina/MiPagina'

<Route path="/mi-pagina" element={
  <ProtectedRoute allowedRoles={['Administrador']}>
    <MiPagina />
  </ProtectedRoute>
} />
```

### 3. Agregar al Sidebar (opcional)

```jsx
// En Sidebar.jsx
const allItems = [
  // ... items existentes
  { 
    icon: MiIcono, 
    label: 'Mi Página', 
    path: '/mi-pagina', 
    roles: ['Administrador'] 
  }
]
```

## 🔍 Debugging

### Ver la ruta actual:

```jsx
import { useLocation } from 'react-router-dom'

function MiComponente() {
  const location = useLocation()
  console.log('Ruta actual:', location.pathname)
}
```

### Ver el historial de navegación:

```jsx
import { useNavigate } from 'react-router-dom'

const navigate = useNavigate()
navigate(-1) // Ir atrás
navigate(1)  // Ir adelante
```

## ⚡ Optimizaciones

- **Lazy Loading**: Cargar componentes bajo demanda
- **Code Splitting**: Dividir el bundle por rutas
- **Prefetching**: Pre-cargar rutas probables

```jsx
import { lazy, Suspense } from 'react'

const Peliculas = lazy(() => import('./pages/Peliculas/Peliculas'))

<Route path="/peliculas" element={
  <Suspense fallback={<div>Cargando...</div>}>
    <ProtectedRoute allowedRoles={['Cliente', 'Cajero', 'Administrador']}>
      <Peliculas />
    </ProtectedRoute>
  </Suspense>
} />
```

## 📝 Notas Importantes

1. **Todas las rutas están protegidas** excepto login y registro
2. **Los roles se verifican en el servidor** (AuthContext)
3. **Las redirecciones son automáticas** según el rol
4. **El Sidebar se adapta** a las rutas disponibles por rol
5. **El estado de autenticación persiste** en localStorage
