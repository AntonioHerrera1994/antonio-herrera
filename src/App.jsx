import { useState } from 'react'
import heroImg from './assets/hero.png'
import {perfil} from './data/cv.js'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Portafolio from './components/Portafolio/Portafolio'
import Experiencia from './components/Experiencia/Experiencia'
import Formacion from './components/Formacion/Formacion'
import Habilidades from './components/Habilidades/Habilidades'


function App() {
  return (
   <>
      <Navbar />
      <main>
        <Hero />
        <Experiencia />
        <Formacion />
          <Portafolio />
          <Habilidades />
      </main>
    </>
  )
}

export default App

