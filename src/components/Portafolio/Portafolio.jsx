import { useState } from 'react'
import './Portafolio.css'
import proyectos from '../../data/proyectos.json'
import Carrusel from './Carrusel'
import ResultadosSEO from './ResultadosSEO'

const categorias = [
  { id: 'todos', label: 'Todos' },
  { id: 'tecnologia', label: 'Tecnología' },
  { id: 'salud', label: 'Salud' },
  { id: 'belleza', label: 'Belleza y Cuidado' },
  { id: 'bienes-raices', label: 'Bienes Raíces' },
  { id: 'transporte', label: 'Transporte' },
  { id: 'educacion', label: 'Educación' },
  { id: 'restaurante', label: 'Restaurante' },
  { id: 'industrial', label: 'Industrial' },
  { id: 'otro', label: 'Otro' },
]

const vikingdev = proyectos.filter((p) => p.brand === 'vikingdev')
const snitch = proyectos.filter((p) => p.brand === 'snitch')

function Portafolio() {
  const [filtro, setFiltro] = useState('todos') // compartido por ambos
  const [vista, setVista] = useState('web')

  return (
    <section id="portafolio" className="section">
      <div className="container">
        <div className="tabs" role="tablist" aria-label="Tipo de portafolio">
          <button
            role="tab"
            aria-selected={vista === 'web'}
            className={`tabs__btn ${vista === 'web' ? 'is-active' : ''}`}
            onClick={() => setVista('web')}
          >
            Páginas web
          </button>
          <button
            role="tab"
            aria-selected={vista === 'seo'}
            className={`tabs__btn ${vista === 'seo' ? 'is-active' : ''}`}
            onClick={() => setVista('seo')}
          >
            SEO
          </button>
        </div>

        {vista === 'web' ? (
          <>
            <Carrusel
              label="Portafolio VikingDev"
              titulo="Proyectos web que he desarrollado"
              subtitulo="Páginas web, tiendas en línea y landing pages para negocios locales e internacionales."
              proyectos={vikingdev}
              categorias={categorias}
              filtro={filtro}
              onFiltro={setFiltro}
            />

            <div className="pf__divider" aria-hidden="true" />

            <Carrusel
              label="Alianza con Snitch Agency"
              titulo="Proyectos con Snitch Agency"
              subtitulo="Sitios web que desarrollé en alianza con Snitch Agency, con su estrategia de marca y mi desarrollo."
              proyectos={snitch}
              categorias={categorias}
              filtro={filtro}
              onFiltro={setFiltro}
            />
          </>
        ) : (
          <ResultadosSEO />
        )}
      </div>
    </section>
  )
}

export default Portafolio