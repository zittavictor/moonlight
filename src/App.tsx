import { useEffect, useRef } from 'react'
import { Routes, Route } from 'react-router'
import Header from './sections/Header'
import Hero from './sections/Hero'
import Mission from './sections/Mission'
import Programs from './sections/Programs'
import Impact from './sections/Impact'
import Donate from './sections/Donate'
import Footer from './sections/Footer'
import Preloader from './sections/Preloader'
import Login from './pages/Login'

function App() {
  const scrollRef = useRef({ y: 0, speed: 0 })

  useEffect(() => {
    let rafId: number
    let prevY = window.scrollY

    const tick = () => {
      const y = window.scrollY
      const delta = y - prevY
      scrollRef.current.y = y
      scrollRef.current.speed = delta
      prevY = y
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)

    return () => cancelAnimationFrame(rafId)
  }, [])

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="*" element={
        <>
          <Preloader />
          <Header scrollRef={scrollRef} />
          <main>
            <Hero />
            <Mission />
            <Programs />
            <Impact />
            <Donate />
          </main>
          <Footer />
        </>
      } />
    </Routes>
  )
}

export default App
