import { writeFile, mkdir } from 'node:fs/promises'

const API_URL = 'https://vikingdevtj.com/api/proyectos.json'
const OUTPUT = 'src/data/proyectos.json'
const key = process.env.PROJECTS_API_KEY

try {
  if (!key) throw new Error('Falta PROJECTS_API_KEY')

  const res = await fetch(API_URL, {
    headers: { 'x-api-key': key },
    signal: AbortSignal.timeout(10000),
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)

  const proyectos = await res.json()
  await mkdir('src/data', { recursive: true })
  await writeFile(OUTPUT, JSON.stringify(proyectos, null, 2))
  console.log(`✓ ${proyectos.length} proyectos guardados`)
} catch (err) {
  console.error(`✗ No se pudieron traer los proyectos: ${err.message}`)

  if (process.env.VERCEL) process.exit(1) // falla build en Vercel

  await writeFile(OUTPUT, '[]') // local: lista vacía
}