# Administrador Home - CineStar

## 📋 Descripción

Vista exclusiva para usuarios con rol de **Administrador** que muestra un dashboard con módulos de gestión y un navbar personalizado.

## 🎯 Acceso

Para acceder a esta vista, inicia sesión con:
- **Email:** `admin@cinestar.com`
- **Contraseña:** `admin123`

## 🏗️ Componentes Creados

### 1. AdministradorHome
**Ubicación:** `src/components/AdministradorHome/`

Componente principal del dashboard del administrador con:
- ✅ Título de bienvenida "Bienvenido Administrador"
- ✅ 4 módulos principales en tarjetas rojas
- ✅ Fondo degradado marrón oscuro/rojo
- ✅ Animaciones con Framer Motion
- ✅ Integración con Sidebar
- ✅ Responsive design

**Módulos:**
1. **Películas** - Crear, Editar, Eliminar Películas
2. **Cajeros** - Dar de Alta, Baja a Cajeros
3. **Reportes** - Ventas, Asistencias, Reservas
4. **Funciones** - Horario, Sala

### 2. NavbarAdmin
**Ubicación:** `src/components/NavbarAdmin/`

Navbar reutilizable con fondo marrón oscuro que incluye:
- ✅ Botón de búsqueda (Search)
- ✅ Botón de notificaciones (Bell)
- ✅ Botón de usuario con nombre
- ✅ Se adapta al estado del Sidebar
- ✅ Responsive design

## 🎨 Estética

### Colores:
- **Fondo principal:** Degradado de `#4a1a1a` a `#1a0505`
- **Navbar:** `rgba(80, 30, 30, 0.95)` con blur
- **Tarjetas:** Degradado de `#e74c3c` a `#c0392b`
- **Texto:** Blanco con sombras

### Efectos:
- Animaciones de entrada con Framer Motion
- Hover effects en tarjetas (escala y elevación)
- Transiciones suaves en todos los elementos
- Backdrop blur en el navbar

## 📁 Estructura de Archivos

```
src/
├── components/
│   ├── AdministradorHome/
│   │   ├── AdministradorHome.jsx     # ✅ NUEVO - Dashboard admin
│   │   └── AdministradorHome.css     # ✅ NUEVO - Estilos del dashboard
│   └── NavbarAdmin/
│       ├── NavbarAdmin.jsx           # ✅ NUEVO - Navbar reutilizable
│       └── NavbarAdmin.css           # ✅ NUEVO - Estilos del navbar
└── App.jsx                           # ✅ MODIFICADO - Lógica de roles
```

## 🔄 Flujo de Autenticación

```
1. Usuario inicia sesión con credenciales de admin
2. AuthContext valida y guarda el usuario
3. App.jsx verifica el rol del usuario
4. Si rol === 'Administrador' → Muestra AdministradorHome
5. Si rol !== 'Administrador' → Muestra Home normal
```

## 💻 Código de Integración

### En App.jsx:
```jsx
import AdministradorHome from './components/AdministradorHome/AdministradorHome'

function AppContent() {
  const { isAuthenticated, user } = useAuth()

  if (isAuthenticated) {
    if (user?.rol === 'Administrador') {
      return <AdministradorHome />
    }
    return <Home />
  }
  // ... resto del código
}
```

### Usar NavbarAdmin en otros componentes:
```jsx
import NavbarAdmin from '../NavbarAdmin/NavbarAdmin'

function MiComponente() {
  return (
    <div>
      <NavbarAdmin />
      {/* Contenido del componente */}
    </div>
  )
}
```

## 🎯 Características del NavbarAdmin

### Botones:
1. **Search (Buscar)**
   - Icono de lupa
   - Circular, 45px de diámetro
   - Hover effect

2. **Bell (Notificaciones)**
   - Icono de campana
   - Circular, 45px de diámetro
   - Hover effect

3. **User (Usuario)**
   - Icono de usuario + nombre
   - Forma de píldora
   - Muestra el nombre del usuario autenticado
   - En móvil solo muestra el icono

### Adaptabilidad:
- Se ajusta automáticamente cuando el Sidebar se colapsa
- Sidebar expandido (240px): Navbar empieza en `left: 240px`
- Sidebar colapsado (80px): Navbar empieza en `left: 80px`
- Móvil: Navbar ocupa todo el ancho (`left: 0`)

## 📱 Responsive Design

### Desktop (> 768px):
- Grid de 2 columnas para los módulos
- Navbar con nombre de usuario visible
- Sidebar visible

### Tablet (768px - 1024px):
- Grid adaptable según el espacio
- Navbar completo

### Mobile (< 768px):
- Grid de 1 columna
- Navbar sin nombre de usuario (solo icono)
- Sidebar oculto por defecto
- Sin margen izquierdo

## 🎨 Tarjetas de Módulos

Cada tarjeta incluye:
- **Icono:** Representativo del módulo
- **Título:** Nombre del módulo
- **Descripción:** Funcionalidades disponibles
- **Botón:** "ACCEDER" para navegar al módulo

### Efectos de Hover:
- Escala: `scale(1.02)`
- Elevación: `translateY(-5px)`
- Sombra más pronunciada
- Overlay de brillo

## 🔧 Personalización

### Agregar nuevos módulos:
```jsx
const adminModules = [
  // ... módulos existentes
  {
    id: 5,
    title: 'Nuevo Módulo',
    description: 'Descripción del módulo',
    icon: TuIcono,
    path: '/admin/nuevo-modulo'
  }
]
```

### Cambiar colores del navbar:
```css
.navbar-admin {
  background: rgba(TU_COLOR, 0.95);
}
```

### Cambiar colores de las tarjetas:
```css
.admin-module-card {
  background: linear-gradient(135deg, #TU_COLOR_1 0%, #TU_COLOR_2 100%);
}
```

## 📊 Comparación de Vistas

| Característica | Home Normal | Administrador Home |
|----------------|-------------|-------------------|
| Rol requerido | Cliente/Cajero | Administrador |
| Navbar | Navbar normal | NavbarAdmin |
| Contenido | Películas y sugerencias | Dashboard de gestión |
| Fondo | Negro con overlay | Degradado marrón/rojo |
| Módulos | No aplica | 4 módulos de gestión |

## ✨ Animaciones

### Entrada:
- Título: Fade in + slide down
- Tarjetas: Fade in + slide up con delay escalonado

### Interacción:
- Hover en tarjetas: Scale + elevación
- Hover en botones: Scale + cambio de fondo
- Click en botones: Scale down

## 🚀 Próximos Pasos

Para implementar las funcionalidades de cada módulo:

1. Crear componentes para cada módulo (Películas, Cajeros, Reportes, Funciones)
2. Implementar routing con React Router
3. Conectar con backend/API
4. Agregar formularios de gestión
5. Implementar tablas de datos
6. Agregar gráficos en Reportes

## 🔐 Seguridad

- Solo usuarios con rol "Administrador" pueden acceder
- El rol se verifica en el servidor (AuthContext)
- La sesión se mantiene en localStorage
- Al cerrar sesión, se redirige al login
