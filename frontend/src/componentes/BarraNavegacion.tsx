import { Search, UserRound, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { LogoIuristia } from './LogoIuristia'

export function BarraNavegacion() {
  const [menuAbierto, setMenuAbierto] = useState(false)
  const cerrar = () => setMenuAbierto(false)

  return <header className="cabecera-sora">
    <div className="contenedor cabecera-sora-interior">
      <div className="marca-sora">
        <LogoIuristia />
      </div>

      <button
        className="menu-sora-boton"
        onClick={() => setMenuAbierto(!menuAbierto)}
        aria-label="Abrir menú"
      >
        {menuAbierto ? <X /> : <Menu />}
      </button>

      <nav className={menuAbierto ? 'menu-sora abierto' : 'menu-sora'}>
        <NavLink to="/" onClick={cerrar}>Inicio</NavLink>
        <NavLink to="/cursos" onClick={cerrar}>Cursos</NavLink>
        <NavLink to="/servicios" onClick={cerrar}>Áreas jurídicas</NavLink>
        <NavLink to="/preguntas" onClick={cerrar}>Preguntas frecuentes</NavLink>
        <NavLink to="/nosotros" onClick={cerrar}>Quiénes somos</NavLink>
        <NavLink to="/contacto" onClick={cerrar}>Contacto</NavLink>
      </nav>

      <div className="acciones-sora">
        <NavLink className="buscar-sora" to="/cursos" aria-label="Buscar cursos"><Search /></NavLink>
        <NavLink className="acceso-sora" to="/acceso"><UserRound />Acceso</NavLink>
      </div>
    </div>
  </header>
}
