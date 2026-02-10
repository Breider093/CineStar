import { createContext, useContext, useState } from 'react'

const SidebarContext = createContext()

export const useSidebar = () => {
  const context = useContext(SidebarContext)
  if (!context) {
    throw new Error('useSidebar debe ser usado dentro de un SidebarProvider')
  }
  return context
}

export const SidebarProvider = ({ children }) => {
  const [isCollapsed, setIsCollapsed] = useState(false)

  const toggleSidebar = () => {
    setIsCollapsed(prev => !prev)
  }

  const value = {
    isCollapsed,
    setIsCollapsed,
    toggleSidebar
  }

  return <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>
}

export default SidebarContext
