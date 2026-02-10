import { useSidebar } from '../../context/SidebarContext'
import Sidebar from '../Sidebar/Sidebar'
import NavbarAdmin from '../NavbarAdmin/NavbarAdmin'
import './CajeroHome.css'

function CajeroHome() {
  const { isCollapsed } = useSidebar()

  return (
    <div className={`cajero-home-container ${isCollapsed ? 'sidebar-collapsed' : ''}`}>
      <Sidebar />
      <NavbarAdmin />
      
      <main className="cajero-main-content">
        <h1>Bienvenido Cajero</h1>
        <p>Panel de control para cajeros</p>
      </main>
    </div>
  )
}

export default CajeroHome
