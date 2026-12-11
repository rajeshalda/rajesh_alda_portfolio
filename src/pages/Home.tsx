import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import type Lenis from 'lenis'
import Hero from '../components/Hero'
import Marquee from '../components/Marquee'
import About from '../components/About'
import Work from '../components/Work'
import Experience from '../components/Experience'
import Footer from '../components/Footer'

export default function Home({ started }: { started: boolean }) {
  const { hash } = useLocation()

  useEffect(() => {
    document.title = 'Rajesh Alda — Software Engineer'
  }, [])

  // Coming from /blog via the menu (e.g. /#projects): scroll to that section
  useEffect(() => {
    if (!hash) return
    const t = setTimeout(() => {
      const el = document.getElementById(hash.slice(1))
      if (!el) return
      const lenis = (window as unknown as { __lenis?: Lenis }).__lenis
      if (lenis) lenis.scrollTo(el, { immediate: true })
      else el.scrollIntoView()
    }, 50)
    return () => clearTimeout(t)
  }, [hash])

  return (
    <>
      <Hero started={started} />
      <Marquee />
      <About />
      <Work />
      <Experience />
      <Footer />
    </>
  )
}
