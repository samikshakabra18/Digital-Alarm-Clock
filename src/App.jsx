import { useState, useEffect } from 'react'
import './App.css'
import DigitalClock from './components/DigitalClock.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <div>
      <DigitalClock />
      <Footer />
    </div>
  )
}

export default App