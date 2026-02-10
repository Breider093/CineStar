# Componente Usuarios - CineStar

## 📋 Descripción

Componente de gestión de usuarios para administradores con tabla completa de información, filtros y acciones.

## 🎯 Acceso

**Ruta:** `/admin/usuarios`  
**Rol requerido:** Administrador

## 📊 Campos de Usuario Mostrados

| Campo | Descripción | Ejemplo |
|-------|-------------|---------|
| ID o Código | Identificador único | USR-00123 |
| Nombre completo | Nombre y apellido | Breider David Nule |
| Correo electrónico | Para contacto o login | breider@cinestar.com |
| Rol / Tipo de usuario | Clasificación del usuario | Administrador, Cajero, Cliente |
| Estado (activo/inactivo) | Permite saber si tiene acceso | Activo, Suspendido |
| Fecha de registro | Cuándo se creó el usuario | 15/10/2025 |
| Último acceso / sesión | Control de actividad | 14/10/2025 - 22:45 |

## 🎨 Características Visuales

### Diseño:
- ✅ Fondo degradado marrón/rojo oscuro
- ✅ Título "Usuarios" centrado
- ✅ Barra de herramientas con filtros y acciones
- ✅ Tabla con fondo semi-transparente
- ✅ Avatares circulares de usuarios
- ✅ Barras de progreso con colores dinámicos
- ✅ Efectos hover en filas

### Colores:
- **Fondo:** Degradado de #5a2020 a #2d0a0a
- **Botón Agregar:** Rojo (#e74c3c)
- **Progreso Verde:** #2ecc71 (≥70%)
- **Progreso Amarillo:** #f39c12 (40-69%)
- **Progreso Rojo:** #e74c3c (<40%)
- **Email:** Azul (#3498db)

## 🔧 Funcionalidades

### Barra de Herramientas:

1. **Search Filters** (Filtros de Búsqueda)
   - Dropdown con filtros:
     - Estado (Activo/Suspendido)
     - Tipo De Usuario (Administrador/Cajero/Cliente)

2. **AGREGAR USUARIO**
   - Botón rojo para crear nuevos usuarios
   - Icono de Plus

3. **EXPORTAR**
   - Botón para exportar datos
   - Icono de Download

### Tabla de Usuarios:

**Columnas:**
1. Checkbox (selección)
2. NOME (Avatar + Nombre + ID)
3. E-MAIL (enlace azul)
4. DATA DE CADASTRO (Fecha de registro)
5. STATUS (Barra de progreso + porcentaje)
6. CONTATO (Teléfono o "NÃO INFORMADO")
7. TIPO (SIM/NÃO)
8. ATIVO (Estado del usuario)
9. GÊNERO (Masculino/Femenino)
10. EDITAR (Menú de opciones)

### Acciones:
- ✅ Selección múltiple con checkboxes
- ✅ Filtrado por estado y rol
- ✅ Búsqueda por nombre o email
- ✅ Menú de opciones por usuario (⋮)
- ✅ Botón "MORE" para cargar más usuarios

## 📁 Estructura de Archivos

```
src/
├── pages/
│   └── Usuarios/
│       ├── Usuarios.jsx          # ✅ NUEVO - Componente principal
│       └── Usuarios.css          # ✅ NUEVO - Estilos
├── components/
│   ├── Sidebar/
│   │   └── Sidebar.jsx           # ✅ MODIFICADO - Agregada opción Usuarios
│   └── AdministradorHome/
│       └── AdministradorHome.jsx # ✅ MODIFICADO - Agregado módulo Usuarios
└── App.jsx                       # ✅ MODIFICADO - Agregada ruta /admin/usuarios
```

## 💻 Datos Precargados

```javascript
const usuarios = [
  {
    id: 'USR-00123',
    nombre: 'Breider David Nule',
    email: 'breider@cinestar.com',
    rol: 'Administrador',
    estado: 'Activo',
    fechaRegistro: '15/10/2025',
    ultimoAcceso: '14/10/2025 - 22:45',
    progreso: 75,
    contacto: 'NÃO INFORMADO',
    tipo: 'SIM',
    genero: 'Masculino'
  },
  // ... más usuarios
]
```

## 🎯 Usuarios de Ejemplo

1. **Breider David Nule** - Administrador - Activo - 75%
2. **Scarlett Johansson** - Cliente - Activo - 75%
3. **Leonardo DiCaprio** - Cajero - Activo - 20%
4. **Patrick Bateman** - Cliente - Suspendido - 50%
5. **Tobey Maguire** - Cliente - Activo - 75%
6. **Travis Bickle** - Cajero - Activo - 75%

## 🔄 Flujo de Uso

### Filtrar Usuarios:
```
1. Click en "Search Filters"
2. Seleccionar Estado (Activo/Suspendido)
3. Seleccionar Tipo (Administrador/Cajero/Cliente)
4. La tabla se actualiza automáticamente
```

### Agregar Usuario:
```
1. Click en "AGREGAR USUARIO"
2. Se abre formulario de creación
3. Completar datos del usuario
4. Guardar
```

### Exportar Datos:
```
1. Click en "EXPORTAR"
2. Se genera archivo con datos de usuarios
3. Descarga automática
```

### Editar Usuario:
```
1. Click en menú (⋮) de la fila
2. Seleccionar acción (Editar/Eliminar/etc.)
3. Realizar cambios
```

## 🎨 Componentes de la UI

### Avatar de Usuario:
```jsx
<img 
  src={usuario.avatar} 
  alt={usuario.nombre} 
  className="user-avatar" 
/>
```

### Barra de Progreso:
```jsx
<div className="status-cell">
  <div 
    className="progress-bar"
    style={{ 
      width: `${progreso}%`,
      backgroundColor: getProgresoColor(progreso)
    }}
  />
  <span>{progreso}%</span>
</div>
```

### Badge de Estado:
```jsx
<span 
  className="status-badge"
  style={{ color: getEstadoColor(estado) }}
>
  {estado}
</span>
```

## 📊 Lógica de Colores

### Barra de Progreso:
```javascript
const getProgresoColor = (progreso) => {
  if (progreso >= 70) return '#2ecc71'  // Verde
  if (progreso >= 40) return '#f39c12'  // Amarillo
  return '#e74c3c'                       // Rojo
}
```

### Estado del Usuario:
```javascript
const getEstadoColor = (estado) => {
  return estado === 'Activo' ? '#2ecc71' : '#e74c3c'
}
```

## 🔍 Filtrado de Usuarios

```javascript
const filteredUsuarios = usuarios.filter(usuario => {
  const matchSearch = usuario.nombre.toLowerCase().includes(searchTerm) ||
                     usuario.email.toLowerCase().includes(searchTerm)
  const matchEstado = !filterEstado || usuario.estado === filterEstado
  const matchRol = !filterRol || usuario.rol === filterRol
  return matchSearch && matchEstado && matchRol
})
```

## 📱 Responsive Design

### Desktop (> 1400px):
- Tabla completa con todas las columnas
- Avatares grandes (45px)
- Espaciado amplio

### Tablet (768px - 1400px):
- Tabla con scroll horizontal
- Columnas comprimidas
- Fuente reducida

### Mobile (< 768px):
- Tabla con scroll horizontal obligatorio
- Ancho mínimo de 1200px
- Botones apilados verticalmente
- Filtros en columna

## 🚀 Próximas Funcionalidades

1. **Crear Usuario**
   - Modal con formulario
   - Validación de campos
   - Generación automática de ID

2. **Editar Usuario**
   - Modal de edición
   - Actualización en tiempo real
   - Historial de cambios

3. **Eliminar Usuario**
   - Confirmación de eliminación
   - Soft delete (marcar como inactivo)
   - Restaurar usuarios eliminados

4. **Exportar Datos**
   - Formato CSV
   - Formato Excel
   - Formato PDF

5. **Búsqueda Avanzada**
   - Búsqueda por múltiples campos
   - Autocompletado
   - Sugerencias

6. **Paginación**
   - Límite de usuarios por página
   - Navegación entre páginas
   - Ir a página específica

7. **Ordenamiento**
   - Ordenar por columna
   - Ascendente/Descendente
   - Múltiples criterios

## 🔐 Permisos

Solo usuarios con rol **Administrador** pueden:
- Ver la lista de usuarios
- Crear nuevos usuarios
- Editar usuarios existentes
- Eliminar usuarios
- Exportar datos de usuarios
- Cambiar roles de usuarios
- Activar/Suspender usuarios

## 💡 Mejores Prácticas

1. **Seguridad:**
   - No mostrar contraseñas
   - Validar permisos en el backend
   - Registrar todas las acciones

2. **UX:**
   - Confirmación antes de eliminar
   - Feedback visual de acciones
   - Mensajes de error claros

3. **Performance:**
   - Paginación para grandes listas
   - Lazy loading de avatares
   - Debounce en búsqueda

4. **Accesibilidad:**
   - Labels en inputs
   - Contraste de colores adecuado
   - Navegación por teclado

## 📝 Notas de Implementación

- Los avatares usan **pravatar.cc** para imágenes de ejemplo
- El progreso es un valor ficticio para demostración
- Los filtros funcionan en tiempo real sin recargar
- La tabla es completamente responsive
- Todos los estilos siguen la paleta de colores del sistema
