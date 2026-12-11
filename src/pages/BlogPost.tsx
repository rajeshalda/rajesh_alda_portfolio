import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { POSTS, getPost, formatDate } from '../blog/posts'
import Footer from '../components/Footer'
import RouteMap from '../blog/RouteMap'

// Route files for trip posts: frontmatter `route: ranchi-bhubaneswar` -> src/blog/routes/ranchi-bhubaneswar.json
const ROUTES = import.meta.glob('../blog/routes/*.json', { eager: true, import: 'default' }) as Record<
  string,
  Parameters<typeof RouteMap>[0]['route']
>

const EASE = [0.22, 1, 0.36, 1] as const

export default function BlogPost() {
  const { slug = '' } = useParams()
  const post = getPost(slug)

  useEffect(() => {
    document.title = post ? `${post.title} — Rajesh Alda` : 'Post not found — Rajesh Alda'
  }, [post])

  if (!post) {
    return (
      <section className="min-h-screen flex flex-col items-center justify-center px-5 text-center">
        <p className="text-[11px] uppercase tracking-[0.3em] text-[#E1E0CC]/50">404</p>
        <h1 className="mt-6 text-5xl sm:text-7xl font-extrabold uppercase tracking-tight">
          Post not <span className="font-serif-italic font-normal lowercase">found</span>
        </h1>
        <Link
          to="/blog"
          className="mt-10 rounded-full border border-[#E1E0CC]/30 px-7 py-4 text-sm uppercase tracking-[0.15em] hover:bg-[#E1E0CC] hover:text-black transition-colors"
        >
          ← All posts
        </Link>
      </section>
    )
  }

  const index = POSTS.findIndex((p) => p.slug === post.slug)
  const next = POSTS[index + 1] ?? POSTS[0]

  return (
    <>
      <article className="relative bg-black pt-36 sm:pt-44 pb-24 px-5 sm:px-8 md:px-12">
        <div className="max-w-4xl mx-auto">
          <Link
            to="/blog"
            className="text-[11px] sm:text-xs uppercase tracking-[0.3em] text-[#E1E0CC]/50 hover:text-[#E1E0CC] transition-colors"
          >
            ← All posts
          </Link>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="mt-12 text-[11px] sm:text-xs uppercase tracking-[0.25em] text-[#E1E0CC]/50"
          >
            {formatDate(post.date)} · {post.readingMinutes} min read · {post.tags.join(' · ')}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="mt-6 text-4xl sm:text-6xl md:text-7xl font-extrabold uppercase tracking-tight leading-[0.95]"
          >
            {post.title}
          </motion.h1>

          {post.summary && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
              className="mt-8 font-serif-italic text-2xl sm:text-3xl text-[#E1E0CC]/80 leading-snug"
            >
              {post.summary}
            </motion.p>
          )}

          {post.stats.length > 0 && (
            <motion.dl
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
              className="mt-14 grid grid-cols-2 sm:grid-cols-4 border-t border-l border-[#E1E0CC]/15"
            >
              {post.stats.map((s) => (
                <div key={s.label} className="border-r border-b border-[#E1E0CC]/15 p-5 sm:p-6">
                  <dt className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#E1E0CC]/50">{s.label}</dt>
                  <dd className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight">{s.value}</dd>
                </div>
              ))}
            </motion.dl>
          )}

          {post.route && ROUTES[`../blog/routes/${post.route}.json`] && (
            <RouteMap route={ROUTES[`../blog/routes/${post.route}.json`]} />
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
            className="mt-14 pt-14 border-t border-[#E1E0CC]/15 blog-prose max-w-2xl"
            dangerouslySetInnerHTML={{ __html: post.html }}
          />

          {next && next.slug !== post.slug && (
            <Link
              to={`/blog/${next.slug}`}
              className="group mt-24 block border-t border-[#E1E0CC]/15 pt-8"
            >
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.3em] text-[#E1E0CC]/50">Next post</p>
              <p className="mt-4 text-3xl sm:text-5xl font-extrabold uppercase tracking-tight leading-none group-hover:translate-x-3 transition-transform duration-500">
                {next.title} <span className="font-serif-italic font-normal">→</span>
              </p>
            </Link>
          )}
        </div>
      </article>
      <Footer />
    </>
  )
}
