import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { blogPosts } from '../data/site'

export default function BlogGrid({ limit }: { limit?: number }) {
  const posts = blogPosts.slice(0, limit)
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {posts.map((p, i) => (
        <motion.article key={p.slug} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-sm transition hover:shadow-lg">
          <div className="flex h-40 items-end bg-navy p-5">
            <span className="rounded-full bg-gold px-3 py-1 text-xs font-extrabold text-navy-900">{p.category}</span>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-navy/50">{p.date}</p>
            <h3 className="mt-2 text-lg font-extrabold leading-snug">{p.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-navy/70">{p.excerpt}</p>
            <Link to={`/blog/${p.slug}`} className="mt-4 inline-block rounded-lg bg-navy px-4 py-2 text-sm font-bold text-white hover:bg-navy-700">Read more</Link>
          </div>
        </motion.article>
      ))}
    </div>
  )
}
