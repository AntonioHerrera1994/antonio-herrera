import { useState } from 'react'

const REPORTE =
  'https://datastudio.google.com/embed/reporting/56816308-d4bd-4460-89d7-2955830eec0c'

const resumen = [
  { sitio: 'GynandMed', dato: '260 clics', extra: 'posición media 9' },
  { sitio: 'Favlash', dato: '38 clics', extra: 'posición media 7,5' },
  { sitio: 'El Bazar de Ángeles', dato: '709 impresiones', extra: 'posición media 7,5' },
  { sitio: 'Define Creative Studio', dato: '25 clics', extra: 'posición media 13,1' },
]

export default function ResultadosSEO() {
  const [cargar, setCargar] = useState(false)

  return (
    <div className="seo">
      <p className="seo__intro">
        Resultados reales de Google Search Console de sitios que he posicionado.
        Últimos 12 meses, datos en vivo.
      </p>

      <ul className="seo__resumen">
        {resumen.map((r) => (
          <li key={r.sitio} className="seo__card">
            <span className="seo__sitio">{r.sitio}</span>
            <strong className="seo__dato">{r.dato}</strong>
            <span className="seo__extra">{r.extra}</span>
          </li>
        ))}
      </ul>

      <div className="seo__marco">
        {cargar ? (
          <iframe
            src={REPORTE}
            title="Resultados SEO en Google Search Console"
            loading="lazy"
            allowFullScreen
            sandbox="allow-storage-access-by-user-activation allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
          />
        ) : (
          <button className="btn seo__cargar" onClick={() => setCargar(true)}>
            Ver informe interactivo
          </button>
        )}
      </div>
    </div>
  )
}