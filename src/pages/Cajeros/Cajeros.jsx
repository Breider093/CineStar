import { useSidebar } from '../../context/SidebarContext'
import Sidebar from '../../components/Sidebar/Sidebar'
import NavbarAdmin from '../../components/NavbarAdmin/NavbarAdmin'
import '../Peliculas/Peliculas.css'

function Cajeros() {
  const { isCollapsed } = useSidebar()

  return (
    <div className={`page-container ${isCollapsed ? 'sidebar-collapsed' : ''}`}>
      <Sidebar />
      <NavbarAdmin />
      
      <main className="page-content">
        <h1>Gestión de Cajeros</h1>
        <p>Dar de Alta, Baja a Cajeros</p>
      </main>
    </div>
  )
}

export default Cajeros
