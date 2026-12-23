import { useEffect, useRef, useState } from 'react'

function Carrusel({ label, titulo, subtitulo, proyectos, categorias, filtro, onFiltro }) {
  const trackRef = useRef(null)
  const [pagina, setPagina] = useState(0)
  const [paginas, setPaginas] = useState(1)

  const visibles = filtro === 'todos'
    ? proyectos
    : proyectos.filter((p) => p.filterCategory === filtro)

  const contar = (cat) =>
    cat === 'todos' ? proyectos.length : proyectos.filter((p) => p.filterCategory === cat).length

  const paso = () => {
    const track = trackRef.current
    const card = track?.querySelector('.pf__card')
    if (!card) return 0
    return card.offsetWidth + (parseFloat(getComputedStyle(track).columnGap) || 0)
  }

  const medir = () => {
    const track = trackRef.current
    const ancho = paso()
    if (!track || !ancho) {
      setPaginas(1)
      setPagina(0)
      return
    }
    const porVista = Math.max(1, Math.round(track.clientWidth / ancho))
    setPaginas(Math.max(1, visibles.length - porVista + 1))
    setPagina(Math.round(track.scrollLeft / ancho))
  }

  useEffect(() => {
    trackRef.current?.scrollTo({ left: 0 }) // reinicia al filtrar
    medir()
    window.addEventListener('resize', medir)
    return () => window.removeEventListener('resize', medir)
  }, [filtro])

  const irA = (i) => trackRef.current?.scrollTo({ left: i * paso() })

  return (
    <div className="pf__block">
      <div className="pf__header">
        <div>
          <span className="section-label">{label}</span>
          <h2 className="section-title">{titulo}</h2>
          <p className="pf__sub">{subtitulo}</p>
        </div>

        <div className="pf__nav">
          <label className="sr-only" htmlFor={`filtro-${label}`}>Filtrar por categoría</label>
          <select
            id={`filtro-${label}`}
            className="pf__select"
            value={filtro}
            onChange={(e) => onFiltro(e.target.value)}
          >
            {categorias.map((c) => (
              <option key={c.id} value={c.id}>{c.label} ({contar(c.id)})</option>
            ))}
          </select>
          <button className="pf__arrow" aria-label="Proyecto anterior" disabled={pagina === 0} onClick={() => irA(pagina - 1)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="15 18 9 12 15 6" /></svg>
          </button>
          <button className="pf__arrow" aria-label="Siguiente proyecto" disabled={pagina >= paginas - 1} onClick={() => irA(pagina + 1)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="9 18 15 12 9 6" /></svg>
          </button>
        </div>
      </div>

      {visibles.length === 0 ? (
        <p className="pf__vacio">No hay proyectos en esta categoría por el momento.</p>
      ) : (
        <ul className="pf__track" ref={trackRef} onScroll={medir} tabIndex={0} aria-label={titulo}>
          {visibles.map((p) => (
            <li key={p.id} className="pf__card">
              <div className="pf__img">
                <img src={p.image} alt={p.imageAlt} loading="lazy" decoding="async" width="480" height="300" />
              </div>
              <div className="pf__body">
                <div className="pf__meta">
                  <span className="pf__cat">{p.category}</span>
                  {p.stack && <span className="pf__stack" data-stack={p.stack}>{p.stack}</span>}
                </div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <a className="pf__link" href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`Ver sitio web de ${p.title}`}>
                  Ver sitio web
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
                </a>
              </div>
            </li>
          ))}
        </ul>
      )}

      {paginas > 1 && (
        <div className="pf__dots">
          {Array.from({ length: paginas }, (_, i) => (
            <button
              key={i}
              className={`pf__dot ${i === pagina ? 'is-active' : ''}`}
              aria-label={`Ir al proyecto ${i + 1}`}
              onClick={() => irA(i)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default Carrusel