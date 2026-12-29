import { useEffect, useRef, useState } from 'react'
import './Apps.css'
import { apps, filtrosApps } from '../../data/apps'

const POR_PAGINA = 1

function VideoLoop({ src, poster, titulo }) {
  const ref = useRef(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return

    // solo al verse
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {})
        else video.pause()
      },
      { threshold: 0.4 }
    )

    obs.observe(video)
    return () => obs.disconnect()
  }, [])

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={`Video de ${titulo}`}
    />
  )
}

function Apps() {
  const [filtro, setFiltro] = useState('todos')
  const [pagina, setPagina] = useState(1)
  const inicio = useRef(null)

  const lista = filtro === 'todos' ? apps : apps.filter((a) => a.tecnologia === filtro)
  const total = Math.ceil(lista.length / POR_PAGINA)
  const visibles = lista.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA)

  const cambiarFiltro = (id) => {
    setFiltro(id)
    setPagina(1) // vuelve al inicio
  }

  const irA = (n) => {
    setPagina(n)
    inicio.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="apps" ref={inicio}>
      <p className="apps__intro">
        Aplicaciones en React, tiendas en línea y plugins a medida en PHP para WordPress.
      </p>

      <div className="apps__filtros">
        {filtrosApps.map((f) => (
          <button
            key={f.id}
            className={`apps__filtro ${filtro === f.id ? 'is-active' : ''}`}
            onClick={() => cambiarFiltro(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {visibles.map((app) => (
        <article key={app.id} className="app">
          <div className="app__media">
            {app.video ? (
              <VideoLoop src={app.video} poster={app.poster} titulo={app.nombre} />
            ) : (
              <img src={app.imagen} alt={`Captura de ${app.nombre}`} loading="lazy" />
            )}
          </div>

          <div className="app__body">
            <div className="app__meta">
              <span className="app__tipo">{app.tipo}</span>
              <span className="app__estado">{app.estado}</span>
            </div>

            <h3>{app.nombre}</h3>
            <p className="app__rol">{app.rol}</p>
            <p className="app__desc">{app.descripcion}</p>

            <ul className="app__logros">
              {app.logros.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>

            <div className="app__stack">
              {Object.entries(app.stack).map(([capa, techs]) => (
                <div key={capa} className="app__capa">
                  <span className="app__capa-label">{capa}</span>
                  <div className="app__chips">
                    {techs.map((t) => (
                      <span key={t} className="app__chip">{t}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="app__links">
              <a className="btn" href={app.url} target="_blank" rel="noopener noreferrer">
                Ver sitio
              </a>
              {app.caso && (
                <a className="app__caso" href={app.caso} target="_blank" rel="noopener noreferrer">
                  Caso de estudio →
                </a>
              )}
            </div>
          </div>
        </article>
      ))}

      {total > 1 && (
        <nav className="pager" aria-label="Paginación de proyectos">
          <button
            className="pager__btn"
            onClick={() => irA(pagina - 1)}
            disabled={pagina === 1}
          >
            ← Anterior
          </button>

          <div className="pager__nums">
            {Array.from({ length: total }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                className={`pager__num ${n === pagina ? 'is-active' : ''}`}
                onClick={() => irA(n)}
                aria-current={n === pagina ? 'page' : undefined}
                aria-label={`Proyecto ${n}`}
              >
                {n}
              </button>
            ))}
          </div>

          <button
            className="pager__btn"
            onClick={() => irA(pagina + 1)}
            disabled={pagina === total}
          >
            Siguiente →
          </button>
        </nav>
      )}
    </div>
  )
}

export default Apps