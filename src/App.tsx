import { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import Menu from './components/Menu'
import Home from './pages/Home'
import BlogIndex from './pages/BlogIndex'
import BlogPost from './pages/BlogPost'

export default function App() {
  const { pathname, hash } = useLocation()
  // Only play the preloader when the visitor lands on the home page
  const [loaded, setLoaded] = useState(() => pathname !== '/')

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.1 })
    ;(window as unknown as { __lenis?: Lenis }).__lenis = lenis
    let raf: number
    const tick = (time: number) => {
      lenis.raf(time)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = loaded ? '' : 'hidden'
  }, [loaded])

  // New page starts at the top (unless we're jumping to a section)
  useEffect(() => {
    if (hash) return
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis
    if (lenis) lenis.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <main className="bg-black min-h-screen text-[#E1E0CC]">
      <Cursor />
      <Menu />
      {!loaded && <Preloader onDone={() => setLoaded(true)} />}
      <Routes>
        <Route path="/" element={<Home started={loaded} />} />
        <Route path="/blog" element={<BlogIndex />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="*" element={<Home started={loaded} />} />
      </Routes>
    </main>
  )
}
