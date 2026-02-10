import { useSidebar } from '../../context/SidebarContext'
import Sidebar from '../../components/Sidebar/Sidebar'
import NavbarAdmin from '../../components/NavbarAdmin/NavbarAdmin'
import '../Peliculas/Peliculas.css'

function Ventas() {
  const { isCollapsed } = useSidebar()

  return (
    <div className={`page-container ${isCollapsed ? 'sidebar-collapsed' : ''}`}>
      <Sidebar />
      <NavbarAdmin />
      
      <main className="page-content">
        <h1>Ventas</h1>
        <p>Gestión de ventas de boletos</p>
      </main>
    </div>
  )
}

export default Ventas
