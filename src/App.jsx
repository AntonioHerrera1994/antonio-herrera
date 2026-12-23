import { useState } from 'react'
import heroImg from './assets/hero.png'
import {perfil} from './data/cv.js'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Portafolio from './components/Portafolio/Portafolio'


function App() {
  return (
   <>
      <Navbar />
      <main>
        <Hero />
          <Portafolio />
      </main>
    </>
  )
}

export default App

