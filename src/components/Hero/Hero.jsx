import './Hero.css'
import foto from '../../assets/antonio.webp'
import { perfil } from '../../data/cv'

function Hero() {
  const mensaje = encodeURIComponent('Hola Antonio, vi tu portafolio y me gustaría platicar.')

  return (
    <section id="inicio" className="hero">
      <div className="container hero__inner">
        <div className="hero__text">
          <span className="section-label">{perfil.rol}</span>
          <h1 className="hero__name">{perfil.nombre}</h1>
          <p className="hero__title">{perfil.titulo} · {perfil.ubicacion}</p>
          <p className="hero__summary">{perfil.resumen}</p>

          <div className="hero__actions">
            <a
              className="btn btn--primary"
              href={`https://wa.me/${perfil.whatsapp}?text=${mensaje}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Escríbeme por WhatsApp
            </a>
            <a className="btn btn--outline" href="#portafolio">Ver proyectos</a>
          </div>

          <p className="hero__available">{perfil.disponibilidad}</p>
        </div>

        <img
          className="hero__photo"
          src={foto}
          alt={`${perfil.nombre}, ${perfil.rol}`}
          width="320"
          height="320"
          fetchPriority="high"
        />
      </div>
    </section>
  )
}

export default Hero