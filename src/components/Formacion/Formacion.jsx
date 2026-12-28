import './Formacion.css'
import { educacion, certificaciones } from '../../data/cv'

function Formacion() {
  return (
    <section id="formacion" className="section">
      <div className="container">
        <span className="section-label">Formación</span>
        <h2 className="section-title">Educación y certificaciones</h2>

        <div className="form__grid">
          <article className="form__edu">
            <span className="form__icon" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10 12 5 2 10l10 5 10-5Z" /><path d="M6 12v5c3 2 9 2 12 0v-5" /></svg>
            </span>
            <span className="form__periodo">{educacion.periodo}</span>
            <h3>{educacion.titulo}</h3>
            <p>{educacion.escuela}</p>
          </article>

          <ul className="form__certs">
            {certificaciones.map((c, i) => (
              <li key={c.nombre} className={`form__cert ${i === 0 ? 'is-destacada' : ''}`}>
                <div className="form__cert-head">
                  <span className="form__emisor">{c.emisor}</span>
                  <span className="form__fecha">{c.fecha}</span>
                </div>
                <h3>{c.nombre}</h3>
                {c.id && <p className="form__id">ID del certificado: {c.id}</p>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Formacion