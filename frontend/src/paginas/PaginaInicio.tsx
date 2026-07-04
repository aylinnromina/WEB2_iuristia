import {
  ArrowRight,
  BookOpenCheck,
  BriefcaseBusiness,
  Building2,
  Check,
  CirclePlay,
  Clock3,
  FileCheck2,
  GraduationCap,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { cursosDemostracion } from '../datos/cursos'

const imagenesCursos = [
  '/images/legal-documentos.jpg',
  '/images/legal-identidad.jpg',
  '/images/academia-juridica-iuristia.png',
]

export function PaginaInicio() {
  return <>
    <section className="hero-impacto">
      <img
        className="hero-impacto-fondo"
        src="/images/capacitacion-juridica-iuristia.png"
        alt="Capacitación jurídica para empresas y estudiantes"
      />
      <div className="hero-impacto-capa" />
      <div className="contenedor hero-impacto-contenido">
        <div className="hero-impacto-texto">
          <span className="insignia-impacto"><Sparkles /> Aprender hoy. Prevenir mañana.</span>
          <h1>El Derecho explicado para <strong>hacerlo parte de tus decisiones.</strong></h1>
          <p>
            Formación jurídica práctica para proteger tu empresa, fortalecer tu
            carrera y resolver dudas de la vida cotidiana.
          </p>
          <div className="hero-impacto-acciones">
            <Link className="boton-impacto principal" to="/cursos">
              Encontrar mi curso <ArrowRight />
            </Link>
            <Link className="boton-impacto transparente" to="/nosotros">
              Descubrir IURISTIA
            </Link>
          </div>
        </div>

        <aside className="curso-flotante-impacto">
          <span>Curso recomendado</span>
          <h2>Bases legales para emprender</h2>
          <p>Construye una empresa con estructura, prevención y seguridad jurídica.</p>
          <div><small><Clock3 />6 horas</small><small>Inicial</small></div>
          <Link to="/cursos/bases-legales-para-emprender">Ver programa <ArrowRight /></Link>
        </aside>
      </div>

      <div className="contenedor metricas-impacto">
        <div><strong>100%</strong><span>En línea y a tu ritmo</span></div>
        <div><strong>3</strong><span>Perfiles de aprendizaje</span></div>
        <div><strong>+ práctica</strong><span>Menos lenguaje complicado</span></div>
        <div><strong>Hotmart</strong><span>Acceso seguro a los cursos</span></div>
      </div>
    </section>

    <section className="buscador-impacto">
      <div className="contenedor buscador-impacto-interior">
        <div><Search /><span>¿Qué necesitas aprender?</span></div>
        <Link to="/cursos">Derecho empresarial</Link>
        <Link to="/cursos">Contratos</Link>
        <Link to="/cursos">Protección de datos</Link>
        <Link className="todos" to="/cursos">Ver todo <ArrowRight /></Link>
      </div>
    </section>

    <section className="seccion cursos-impacto">
      <div className="contenedor">
        <header className="cabecera-seccion-impacto">
          <div>
            <span className="etiqueta-impacto">Cursos destacados</span>
            <h2>Empieza con una habilidad que puedas aplicar.</h2>
          </div>
          <p>Programas diseñados alrededor de problemas reales, explicados paso a paso y disponibles en línea.</p>
        </header>

        <div className="cursos-impacto-grid">
          {cursosDemostracion.map((curso, indice) =>
            <article className="curso-impacto" key={curso.slug}>
              <div className="curso-impacto-imagen">
                <img src={imagenesCursos[indice]} alt="" />
                <span>{curso.level}</span>
              </div>
              <div className="curso-impacto-contenido">
                <small>{curso.category}</small>
                <h3>{curso.title}</h3>
                <p>{curso.description}</p>
                <div className="curso-impacto-datos">
                  <span><Clock3 />{curso.duration}</span>
                  <span><Users />{curso.audience}</span>
                </div>
                <footer>
                  <strong>{curso.price}</strong>
                  <Link to={`/cursos/${curso.slug}`}>Conocer curso <ArrowRight /></Link>
                </footer>
              </div>
            </article>
          )}
        </div>
        <Link className="boton-impacto catalogo" to="/cursos">Explorar el catálogo completo <ArrowRight /></Link>
      </div>
    </section>

    <section className="audiencias-impacto">
      <div className="contenedor">
        <header className="cabecera-seccion-impacto clara">
          <div><span className="etiqueta-impacto">Una plataforma, distintos objetivos</span><h2>¿Qué quieres lograr?</h2></div>
          <p>Elige el camino que mejor se ajusta a tu momento profesional, académico o personal.</p>
        </header>
        <div className="audiencias-impacto-grid">
          <article>
            <span>01</span><Building2 /><h3>Proteger mi empresa</h3>
            <p>Formalización, contratos, cumplimiento, relaciones laborales y protección del patrimonio.</p>
            <Link to="/cursos">Cursos para empresas <ArrowRight /></Link>
          </article>
          <article className="destacado">
            <span>02</span><GraduationCap /><h3>Impulsar mi carrera</h3>
            <p>Refuerza tus materias, comprende casos y desarrolla criterio jurídico aplicable.</p>
            <Link to="/cursos">Cursos para estudiantes <ArrowRight /></Link>
          </article>
          <article>
            <span>03</span><ShieldCheck /><h3>Conocer mis derechos</h3>
            <p>Comprende temas legales cotidianos, especialmente en materia familiar y patrimonial.</p>
            <Link to="/cursos">Cursos para público general <ArrowRight /></Link>
          </article>
        </div>
      </div>
    </section>

    <section className="seccion beneficios-impacto">
      <div className="contenedor beneficios-impacto-grid">
        <div className="beneficios-impacto-presentacion">
          <span className="etiqueta-impacto">Aprender con IURISTIA</span>
          <h2>No se trata de memorizar leyes. Se trata de saber qué hacer.</h2>
          <p>Convertimos conceptos jurídicos en herramientas útiles para reconocer riesgos y tomar decisiones informadas.</p>
          <Link className="boton-impacto principal" to="/nosotros">Conocer nuestra metodología <ArrowRight /></Link>
        </div>
        <div className="beneficios-impacto-mosaico">
          <article className="amplio"><BookOpenCheck /><h3>Contenido que se entiende</h3><p>Explicaciones claras sin perder rigor profesional.</p></article>
          <article><BriefcaseBusiness /><h3>Casos reales</h3><p>Aprendizaje conectado con situaciones concretas.</p></article>
          <article><FileCheck2 /><h3>Recursos útiles</h3><p>Material para consultar y aplicar después del curso.</p></article>
          <article className="amplio acento"><Star /><h3>Enfoque preventivo</h3><p>Aprende antes de que una duda se convierta en un problema costoso.</p></article>
        </div>
      </div>
    </section>

    <section className="identidad-impacto">
      <div className="contenedor identidad-impacto-grid">
        <div className="identidad-impacto-titulo">
          <span>IURISTIA · Crece · Trasciende</span>
          <h2>Conocimiento jurídico que abre posibilidades.</h2>
        </div>
        <article><small>Misión</small><h3>Hacer el Derecho más accesible.</h3><p>Brindamos formación jurídica clara y práctica para que personas y organizaciones actúen con mayor seguridad.</p></article>
        <article><small>Visión</small><h3>Crear una cultura legal preventiva.</h3><p>Buscamos ser una plataforma referente por su rigor, cercanía y capacidad de transformar conocimiento en acción.</p></article>
      </div>
    </section>

    <section className="seccion video-impacto">
      <div className="contenedor video-impacto-marco">
        <div className="video-impacto-imagen">
          <img src="/images/legal-documentos.jpg" alt="" />
          <button type="button" aria-label="Video de presentación próximamente"><CirclePlay /></button>
        </div>
        <div>
          <span className="etiqueta-impacto">Próximamente</span>
          <h2>Conoce a las personas detrás de la formación.</h2>
          <p>Este espacio queda preparado para el video del negocio o del instructor.</p>
          <div><Check />Experiencia profesional <Check />Enfoque práctico <Check />Acompañamiento claro</div>
        </div>
      </div>
    </section>

    <section className="cta-impacto">
      <div className="contenedor cta-impacto-interior">
        <div><span>Tu siguiente decisión puede comenzar aquí.</span><h2>Aprende Derecho con propósito.</h2></div>
        <div><Link className="boton-impacto claro" to="/cursos">Ver cursos <ArrowRight /></Link><Link className="cta-contacto" to="/contacto">Solicitar información</Link></div>
      </div>
    </section>
  </>
}
