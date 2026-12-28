import { useEffect, useRef, useState } from 'react'
import './Habilidades.css'
import { habilidades, idiomas } from '../../data/cv'

const iconos = {
  'Frontend y CMS': <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />,
  'Backend y bases de datos': <><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5" /><path d="M3 12c0 1.7 4 3 9 3s9-1.3 9-3" /></>,
  'MarTech y CRM': <><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" /></>,
  'Marketing y analítica': <path d="M3 3v18h18M7 15l4-4 3 3 6-6" />,
}

function Habilidades() {
  const idiomasRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        obs.disconnect() // solo una vez
      }
    }, { threshold: 0.4 })

    if (idiomasRef.current) obs.observe(idiomasRef.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="habilidades" className="section">
      <div className="container">
        <span className="section-label">Habilidades</span>
        <h2 className="section-title">Herramientas con las que trabajo</h2>

        <div className="hab__grid">
          {habilidades.map((h) => (
            <article key={h.grupo} className="hab__card">
              <span className="hab__icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {iconos[h.grupo]}
                </svg>
              </span>
              <h3>{h.grupo}</h3>
              <ul className="hab__chips">
                {h.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <article className="hab__idiomas" ref={idiomasRef}>
          <h3>Idiomas</h3>
          <ul>
            {idiomas.map((i) => (
              <li key={i.nombre} className="hab__idioma">
                <div className="hab__idioma-head">
                  <span>{i.nombre}</span>
                  <span>{i.nivel}%</span>
                </div>
                <div
                  className="hab__barra"
                  role="progressbar"
                  aria-valuenow={i.nivel}
                  aria-valuemin="0"
                  aria-valuemax="100"
                  aria-label={`Nivel de ${i.nombre}`}
                >
                  <span style={{ width: visible ? `${i.nivel}%` : '0%' }}></span>
                </div>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  )
}

export default Habilidades