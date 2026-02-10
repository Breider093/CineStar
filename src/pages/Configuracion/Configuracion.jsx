import { useSidebar } from '../../context/SidebarContext'
import Sidebar from '../../components/Sidebar/Sidebar'
import NavbarAdmin from '../../components/NavbarAdmin/NavbarAdmin'
import '../Peliculas/Peliculas.css'

function Configuracion() {
  const { isCollapsed } = useSidebar()

  return (
    <div className={`page-container ${isCollapsed ? 'sidebar-collapsed' : ''}`}>
      <Sidebar />
      <NavbarAdmin />
      
      <main className="page-content">
        <h1>Configuración</h1>
        <p>Configuración del sistema</p>
      </main>
    </div>
  )
}

export default Configuracion
