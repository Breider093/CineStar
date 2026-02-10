# Solución de Problemas - CineStar

## ❌ Problema: No se muestra la pantalla de Iniciar Sesión

### Causa:
Puede haber una sesión guardada en localStorage de un login anterior.

### Solución 1: Limpiar localStorage desde la consola del navegador

1. Abre las **DevTools** del navegador (F12)
2. Ve a la pestaña **Console**
3. Ejecuta el siguiente comando:
```javascript
localStorage.clear()
```
4. Recarga la página (F5)

### Solución 2: Limpiar solo la sesión de CineStar

En la consola del navegador:
```javascript
localStorage.removeItem('currentUser')
```

### Solución 3: Agregar botón de logout temporal

Si estás en Home o AdministradorHome, busca el botón de "Cerrar Sesión" en el Sidebar (abajo) y haz clic en él.

## ❌ Problema: Error de imports

### Síntoma:
```
Cannot find module './components/IniciarSesion'
```

### Solución:
Los imports en `App.jsx` deben incluir la ruta completa:

```jsx
// ❌ Incorrecto
import IniciarSesion from './components/IniciarSesion'

// ✅ Correcto
import IniciarSesion from './components/IniciarSesion/IniciarSesion'
```

## ❌ Problema: La app se queda en "Cargando..."

### Causa:
El AuthContext está verificando el localStorage pero no termina de cargar.

### Solución:
1. Verifica que `AuthContext.jsx` tenga el `setLoading(false)` en el useEffect
2. Limpia el localStorage
3. Recarga la aplicación

## ❌ Problema: No se ve el Sidebar

### Causa:
El usuario no está autenticado o hay un error en el SidebarContext.

### Solución:
1. Verifica que hayas iniciado sesión correctamente
2. Revisa la consola del navegador por errores
3. Verifica que `App.jsx` tenga el `SidebarProvider`

## ❌ Problema: El contenido no se adapta al Sidebar

### Causa:
Falta la clase `sidebar-collapsed` o el componente no usa `useSidebar()`.

### Solución:
En tu componente:
```jsx
import { useSidebar } from '../../context/SidebarContext'

function MiComponente() {
  const { isCollapsed } = useSidebar()
  
  return (
    <div className={`mi-container ${isCollapsed ? 'sidebar-collapsed' : ''}`}>
      {/* contenido */}
    </div>
  )
}
```

## 🔧 Comandos Útiles

### Iniciar el servidor de desarrollo:
```bash
npm run dev
```

### Limpiar node_modules y reinstalar:
```bash
rm -rf node_modules
npm install
```

### Ver errores en tiempo real:
Abre las DevTools (F12) y ve a la pestaña Console

## 📝 Verificación Rápida

### 1. Verificar que los archivos existen:
```
src/
├── components/
│   ├── IniciarSesion/
│   │   └── IniciarSesion.jsx
│   ├── Registro/
│   │   └── Registro.jsx
│   ├── Home/
│   │   └── Home.jsx
│   └── AdministradorHome/
│       └── AdministradorHome.jsx
├── context/
│   ├── AuthContext.jsx
│   └── SidebarContext.jsx
└── App.jsx
```

### 2. Verificar imports en App.jsx:
```jsx
import IniciarSesion from './components/IniciarSesion/IniciarSesion'
import Registro from './components/Registro/Registro'
import Home from './components/Home/Home'
import AdministradorHome from './components/AdministradorHome/AdministradorHome'
```

### 3. Verificar que App.jsx tiene los Providers:
```jsx
function App() {
  return (
    <AuthProvider>
      <SidebarProvider>
        <AppContent />
      </SidebarProvider>
    </AuthProvider>
  )
}
```

## 🐛 Debugging

### Ver el estado de autenticación:
En cualquier componente que use `useAuth()`:
```jsx
const { user, isAuthenticated, loading } = useAuth()
console.log('User:', user)
console.log('Authenticated:', isAuthenticated)
console.log('Loading:', loading)
```

### Ver el estado del Sidebar:
En cualquier componente que use `useSidebar()`:
```jsx
const { isCollapsed } = useSidebar()
console.log('Sidebar collapsed:', isCollapsed)
```

### Ver el localStorage:
En la consola del navegador:
```javascript
console.log(localStorage.getItem('currentUser'))
```

## 🔄 Flujo de Carga de la App

```
1. App inicia
2. AuthProvider se monta
3. AuthContext verifica localStorage
4. Si hay sesión guardada:
   - Carga el usuario
   - isAuthenticated = true
   - loading = false
   - Muestra Home o AdministradorHome según rol
5. Si NO hay sesión:
   - user = null
   - isAuthenticated = false
   - loading = false
   - Muestra IniciarSesion
```

## ⚠️ Errores Comunes

### 1. "useAuth must be used within an AuthProvider"
**Causa:** Estás usando `useAuth()` fuera del `AuthProvider`
**Solución:** Asegúrate de que tu componente esté dentro del `AuthProvider` en `App.jsx`

### 2. "useSidebar must be used within a SidebarProvider"
**Causa:** Estás usando `useSidebar()` fuera del `SidebarProvider`
**Solución:** Asegúrate de que tu componente esté dentro del `SidebarProvider` en `App.jsx`

### 3. "Cannot read property 'rol' of null"
**Causa:** Estás intentando acceder a `user.rol` pero `user` es null
**Solución:** Usa optional chaining: `user?.rol`

## 🚀 Reinicio Completo

Si nada funciona, haz un reinicio completo:

1. Detén el servidor (Ctrl + C)
2. Limpia localStorage:
```javascript
localStorage.clear()
```
3. Reinicia el servidor:
```bash
npm run dev
```
4. Recarga la página con caché limpio (Ctrl + Shift + R)

## 📞 Checklist de Verificación

- [ ] Los imports en App.jsx son correctos
- [ ] AuthProvider envuelve toda la app
- [ ] SidebarProvider está dentro de AuthProvider
- [ ] localStorage está limpio
- [ ] No hay errores en la consola
- [ ] El servidor está corriendo (npm run dev)
- [ ] Los archivos de componentes existen
- [ ] Los archivos de contexto existen
