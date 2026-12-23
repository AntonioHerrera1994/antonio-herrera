import { useState } from 'react'
import heroImg from './assets/hero.png'
import {perfil} from './data/cv.js'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'

import viteLogo from './assets/vite.svg'


function App() {
  return (
   <>
      <Navbar />
      <main>
        <Hero />
      </main>
    </>
  )
}

export default App

