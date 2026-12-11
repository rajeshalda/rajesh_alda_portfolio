import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { POSTS, formatDate } from '../blog/posts'
import Footer from '../components/Footer'

const EASE = [0.22, 1, 0.36, 1] as const

export default function BlogIndex() {
  useEffect(() => {
    document.title = 'Blog — Rajesh Alda'
  }, [])

  return (
    <>
      <section className="relative bg-black pt-36 sm:pt-44 md:pt-52 pb-24 sm:pb-32 px-5 sm:px-8 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <Link
              to="/"
              className="text-[11px] sm:text-xs uppercase tracking-[0.3em] text-[#E1E0CC]/50 hover:text-[#E1E0CC] transition-colors"
            >
              ← Rajesh Alda
            </Link>
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.3em] text-[#E1E0CC]/50">
              {POSTS.length} {POSTS.length === 1 ? 'post' : 'posts'}
            </p>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="mt-10 text-[18vw] md:text-[13vw] font-extrabold uppercase tracking-tight leading-[0.85]"
          >
            Journal<span className="font-serif-italic font-normal lowercase">.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
            className="mt-8 max-w-xl text-lg sm:text-2xl text-[#E1E0CC]/70"
          >
            Notes on <span className="font-serif-italic text-[#E1E0CC]">cloud</span>, AI tools, and the things I
            learn while building.
          </motion.p>

          <div className="mt-20 sm:mt-28">
            {POSTS.map((post, i) => (
              <motion.div
                key={post.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: i * 0.08, ease: EASE }}
              >
                <Link
                  to={`/blog/${post.slug}`}
                  className="group relative block border-t border-[#E1E0CC]/15 last:border-b overflow-hidden"
                >
                  <div className="absolute inset-0 bg-[#E1E0CC] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]" />
                  <div className="relative flex flex-col md:flex-row md:items-center gap-3 md:gap-8 px-1 sm:px-2 py-8 sm:py-10 transition-colors duration-300 group-hover:text-black">
                    <span className="text-[11px] sm:text-xs tracking-[0.2em] uppercase text-[#E1E0CC]/40 group-hover:text-black/50 transition-colors duration-300 md:w-32 shrink-0">
                      {formatDate(post.date)}
                    </span>
                    <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight leading-none md:flex-1 group-hover:translate-x-3 transition-transform duration-500">
                      {post.title}
                    </h2>
                    <div className="md:w-72 shrink-0">
                      <p className="text-xs sm:text-sm text-[#E1E0CC]/60 group-hover:text-black/70 transition-colors duration-300">
                        {post.summary}
                      </p>
                      <p className="mt-2 text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#E1E0CC]/40 group-hover:text-black/50 transition-colors duration-300">
                        {post.readingMinutes} min read · {post.tags.join(' · ')}
                      </p>
                    </div>
                    <ArrowUpRight className="hidden md:block w-8 h-8 shrink-0 -translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}
