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
          <p className="hero__title">{perfil.titulo}</p>
          <p className="hero__summary">{perfil.resumen}</p>

<ul className="hero__contacto">
  <li>
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" /><circle cx="12" cy="10" r="2.5" /></svg>
    {perfil.ubicacion}
  </li>
  <li>
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
    <a href={`mailto:${perfil.email}`}>{perfil.email}</a>
  </li>
  <li>
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12Z" /></svg>
    <a href={`https://wa.me/${perfil.whatsapp}?text=${mensaje}`} target="_blank" rel="noopener noreferrer">{perfil.telefono}</a>
  </li>
</ul>

<div className="hero__actions">
  <a className="btn btn--primary" href={`https://wa.me/${perfil.whatsapp}?text=${mensaje}`} target="_blank" rel="noopener noreferrer">
    Escríbeme por WhatsApp
  </a>
  <a className="btn btn--outline" href={`mailto:${perfil.email}`}>Enviar correo</a>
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