import {
  ArrowRight,
  Bookmark,
  Clock3,
  GraduationCap,
  Search,
  SlidersHorizontal,
  Wifi,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { cursosDemostracion } from '../datos/cursos'
import { obtenerCursos } from '../servicios/servicioApi'
import type { Curso } from '../tipos'

const imagenesCurso = [
  '/images/legal-documentos.jpg',
  '/images/academia-juridica-iuristia.png',
  '/images/legal-identidad.jpg',
]

export function PaginaCursos() {
  const [cursos, setCursos] = useState<Curso[]>(cursosDemostracion)
  const [busqueda, setBusqueda] = useState('')
  const [nivel, setNivel] = useState('Todos')
  const [categoria, setCategoria] = useState('Todas')

  useEffect(() => {
    obtenerCursos().then(resultado => setCursos(resultado.cursos))
  }, [])

  const categorias = useMemo(
    () => ['Todas', ...Array.from(new Set(cursos.map(curso => curso.category)))],
    [cursos],
  )

  const visibles = cursos.filter(curso => {
    const coincideTexto = `${curso.title} ${curso.category} ${curso.audience}`
      .toLowerCase()
      .includes(busqueda.toLowerCase())
    const coincideNivel = nivel === 'Todos' || curso.level === nivel
    const coincideCategoria = categoria === 'Todas' || curso.category === categoria
    return coincideTexto && coincideNivel && coincideCategoria
  })

  return <>
    <section className="portada-cursos-sora">
      <div className="portada-cursos-sora-fondo" />
      <div className="contenedor portada-cursos-sora-contenido">
        <span>Formación jurídica práctica</span>
        <h1>Cursos</h1>
        <p>Encuentra el programa que necesitas para aprender, aplicar y avanzar con seguridad.</p>
        <label className="busqueda-portada-sora">
          <input
            value={busqueda}
            onChange={evento => setBusqueda(evento.target.value)}
            placeholder="Buscar cursos, temas o público..."
          />
          <Search />
        </label>
      </div>
    </section>

    <section className="catalogo-sora">
      <div className="contenedor">
        <div className="filtros-sora">
          <div><SlidersHorizontal /><strong>Filtrar cursos</strong></div>
          <label>
            <span>Área jurídica</span>
            <select value={categoria} onChange={evento => setCategoria(evento.target.value)}>
              {categorias.map(opcion => <option key={opcion}>{opcion}</option>)}
            </select>
          </label>
          <label>
            <span>Nivel</span>
            <select value={nivel} onChange={evento => setNivel(evento.target.value)}>
              <option>Todos</option>
              <option>Inicial</option>
              <option>Intermedio</option>
            </select>
          </label>
          <div className="resultado-filtros">{visibles.length} cursos disponibles</div>
        </div>

        <div className="lista-cursos-sora">
          {visibles.map((curso, indice) =>
            <article className={`curso-sora tono-${indice % 3}`} key={curso.slug}>
              <div className="curso-sora-imagen">
                <img src={imagenesCurso[indice % imagenesCurso.length]} alt="" />
              </div>
              <div className="curso-sora-informacion">
                <small>{curso.category}</small>
                <h2>{curso.title}</h2>
                <p>{curso.description}</p>
                <div>
                  <span><GraduationCap />{curso.level}</span>
                  <span><Clock3 />{curso.duration}</span>
                  <span><Wifi />En línea</span>
                </div>
              </div>
              <aside>
                <button type="button" aria-label={`Guardar ${curso.title}`}><Bookmark /></button>
                <strong>{curso.price}</strong>
                <Link to={`/cursos/${curso.slug}`}>Ver curso <ArrowRight /></Link>
                <a href={curso.hotmartUrl} target="_blank" rel="noreferrer">Ir a Hotmart</a>
              </aside>
            </article>
          )}
        </div>

        {visibles.length === 0 &&
          <div className="sin-resultados-sora">
            <Search />
            <h2>No encontramos cursos con esos filtros.</h2>
            <p>Prueba con otra palabra o selecciona “Todos”.</p>
          </div>
        }
      </div>
    </section>
  </>
}
