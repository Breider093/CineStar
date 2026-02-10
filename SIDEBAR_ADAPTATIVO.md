# Sidebar Adaptativo - CineStar

## 📋 Descripción

El contenido de Home se adapta automáticamente cuando el Sidebar se expande o colapsa, proporcionando una experiencia de usuario fluida.

## 🎯 Funcionamiento

### Estado del Sidebar:
- **Expandido (240px)**: Home tiene `margin-left: 240px`
- **Colapsado (80px)**: Home tiene `margin-left: 80px`
- **Móvil**: Home tiene `margin-left: 0` (sin margen)

### Transiciones:
- Todas las transiciones son suaves con `transition: 0.3s ease`
- El Sidebar y el contenido se mueven sincronizadamente

## 🔧 Implementación Técnica

### 1. SidebarContext
Contexto global que comparte el estado del Sidebar con todos los componentes:

```jsx
// src/context/SidebarContext.jsx
export const SidebarProvider = ({ children }) => {
  const [isCollapsed, setIsCollapsed] = useState(false)
  
  const toggleSidebar = () => {
    setIsCollapsed(prev => !prev)
  }

  return (
    <SidebarContext.Provider value={{ isCollapsed, toggleSidebar }}>
      {children}
    </SidebarContext.Provider>
  )
}
```

### 2. Sidebar Component
Usa el contexto para controlar su estado:

```jsx
import { useSidebar } from '../../context/SidebarContext'

function Sidebar() {
  const { isCollapsed, toggleSidebar } = useSidebar()
  
  return (
    <aside className={`sidebar-container ${isCollapsed ? 'collapsed' : ''}`}>
      <button onClick={toggleSidebar}>Toggle</button>
      {/* Contenido del sidebar */}
    </aside>
  )
}
```

### 3. Home Component
Se adapta según el estado del Sidebar:

```jsx
import { useSidebar } from '../../context/SidebarContext'

function Home() {
  const { isCollapsed } = useSidebar()
  
  return (
    <div className={`home-container ${isCollapsed ? 'sidebar-collapsed' : ''}`}>
      {/* Contenido de Home */}
    </div>
  )
}
```

### 4. CSS Adaptativo

```css
/* Estado normal - Sidebar expandido */
.home-container {
  margin-left: 240px;
  transition: margin-left 0.3s ease;
}

/* Estado colapsado - Sidebar minimizado */
.home-container.sidebar-collapsed {
  margin-left: 80px;
}

/* Responsive - Móviles */
@media (max-width: 768px) {
  .home-container,
  .home-container.sidebar-collapsed {
    margin-left: 0;
  }
}
```

## 📁 Archivos Modificados

```
src/
├── context/
│   ├── SidebarContext.jsx          # ✅ NUEVO - Contexto del Sidebar
│   └── AuthContext.jsx             # Contexto de autenticación
├── components/
│   ├── Sidebar/
│   │   ├── Sidebar.jsx             # ✅ MODIFICADO - Usa SidebarContext
│   │   └── Sidebar.css             # Estilos del sidebar
│   └── Home/
│       ├── Home.jsx                # ✅ MODIFICADO - Se adapta al sidebar
│       └── Home.css                # ✅ MODIFICADO - Estilos adaptativos
└── App.jsx                         # ✅ MODIFICADO - Incluye SidebarProvider
```

## 🎨 Comportamiento Visual

### Desktop (> 768px):
1. **Sidebar Expandido (240px)**:
   - Home tiene margen izquierdo de 240px
   - Contenido ocupa el espacio restante
   - Navbar y contenido alineados correctamente

2. **Sidebar Colapsado (80px)**:
   - Home tiene margen izquierdo de 80px
   - Contenido se expande automáticamente
   - Más espacio para el contenido principal

### Mobile (< 768px):
- Sidebar se oculta fuera de pantalla
- Home ocupa todo el ancho (margin-left: 0)
- Sidebar se puede mostrar con overlay

## 🔄 Flujo de Datos

```
1. Usuario hace clic en botón toggle del Sidebar
2. Sidebar llama a toggleSidebar() del SidebarContext
3. SidebarContext actualiza isCollapsed
4. Sidebar recibe el nuevo estado y cambia su ancho
5. Home recibe el nuevo estado y ajusta su margin-left
6. Ambos componentes se animan simultáneamente
```

## 💡 Ventajas

✅ **Sincronización**: Sidebar y Home siempre están sincronizados
✅ **Reutilizable**: Cualquier componente puede usar useSidebar()
✅ **Responsive**: Se adapta automáticamente a móviles
✅ **Suave**: Transiciones fluidas y profesionales
✅ **Mantenible**: Lógica centralizada en un solo contexto

## 🎯 Uso en Otros Componentes

Si quieres que otros componentes también se adapten al Sidebar:

```jsx
import { useSidebar } from '../../context/SidebarContext'

function MiComponente() {
  const { isCollapsed } = useSidebar()
  
  return (
    <div className={isCollapsed ? 'sidebar-collapsed' : 'sidebar-expanded'}>
      {/* Tu contenido */}
    </div>
  )
}
```

## 📊 Estados del Sistema

| Estado Sidebar | Ancho Sidebar | Margen Home | Ancho Disponible |
|----------------|---------------|-------------|------------------|
| Expandido      | 240px         | 240px       | calc(100% - 240px) |
| Colapsado      | 80px          | 80px        | calc(100% - 80px) |
| Móvil          | Oculto        | 0px         | 100% |

## 🔍 Debugging

Para verificar el estado del Sidebar en cualquier componente:

```jsx
const { isCollapsed } = useSidebar()
console.log('Sidebar colapsado:', isCollapsed)
```

## ⚡ Performance

- **Re-renders mínimos**: Solo los componentes que usan useSidebar() se re-renderizan
- **Transiciones CSS**: Usa GPU para animaciones suaves
- **Estado global eficiente**: Context API optimizado
