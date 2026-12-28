import './Experiencia.css'
import { experiencia } from '../../data/cv'

function Experiencia() {
  return (
    <section id="experiencia" className="section">
      <div className="container">
        <span className="section-label">Experiencia</span>
        <h2 className="section-title">Dónde he trabajado</h2>

        <ol className="exp">
          {experiencia.map((e) => {
            const actual = e.periodo.includes('Actualidad')

            return (
              <li key={e.empresa} className={`exp__item ${actual ? 'is-actual' : ''}`}>
                <span className="exp__dot" aria-hidden="true"></span>

                <article className="exp__card">
                  <header className="exp__head">
                    <div>
                      <h3 className="exp__puesto">{e.puesto}</h3>
                      <p className="exp__empresa">
                        {e.empresa}
                        {e.modalidad && <span className="exp__tag">{e.modalidad}</span>}
                      </p>
                    </div>
                    <span className="exp__periodo">{e.periodo}</span>
                  </header>

                  <ul className="exp__logros">
                    {e.logros.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                </article>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

export default Experiencia