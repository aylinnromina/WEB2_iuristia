import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { configuracionSitio } from '../datos/configuracionSitio'
import { LogoIuristia } from './LogoIuristia'

export function PiePagina() {
  return <footer className="pie-sora">
    <div className="onda-pie-sora" />
    <div className="contenedor insignia-pie-sora"><LogoIuristia /></div>

    <div className="contenedor contacto-pie-sora">
      <div>
        <span>¿Necesitas orientación?</span>
        <h2>Te ayudamos a elegir por dónde comenzar.</h2>
      </div>
      <Link to="/contacto">Hablar con IURISTIA <ArrowUpRight /></Link>
    </div>

    <div className="contenedor columnas-pie-sora">
      <div>
        <small>Explora</small>
        <Link to="/cursos">Cursos</Link>
        <Link to="/servicios">Áreas jurídicas</Link>
        <Link to="/nosotros">Quiénes somos</Link>
      </div>
      <div>
        <small>Empresas</small>
        <Link to="/servicios">Capacitación para equipos</Link>
        <Link to="/cursos">Derecho empresarial</Link>
        <Link to="/contacto">Solicitar información</Link>
      </div>
      <div>
        <small>Ayuda</small>
        <Link to="/preguntas">Preguntas frecuentes</Link>
        <Link to="/contacto">Centro de ayuda</Link>
        <Link to="/acceso">Acceso</Link>
      </div>
      <div>
        <small>Legal</small>
        <Link to="/privacidad">Aviso de privacidad</Link>
        <Link to="/terminos">Términos y condiciones</Link>
      </div>
    </div>

    <div className="contenedor datos-pie-sora">
      <a href={`mailto:${configuracionSitio.correo}`}><Mail />{configuracionSitio.correo}</a>
      <Link to="/contacto"><MessageCircle />Enviar un mensaje</Link>
      <span>© 2026 IURISTIA · Crece · Trasciende</span>
    </div>
  </footer>
}
