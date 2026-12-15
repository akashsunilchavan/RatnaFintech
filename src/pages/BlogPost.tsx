import { Link, useParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import NotFound from './NotFound'
import { blogPosts } from '../data/site'
import { usePageTitle } from '../hooks/usePageTitle'

export default function BlogPost() {
  const { slug } = useParams()
  const post = blogPosts.find((p) => p.slug === slug)
  usePageTitle(post?.title)
  if (!post) return <NotFound />
  return (
    <>
      <PageHeader title={post.category} subtitle={post.date} />
      <article className="px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl">{post.title}</h1>
          <div className="mt-8 space-y-5 text-base leading-relaxed text-navy/80">
            {post.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap gap-4">
            <Link to="/apply" className="rounded-full bg-navy px-7 py-3 font-bold text-white hover:bg-navy-700">Apply for a loan</Link>
            <Link to="/blog" className="rounded-full border-2 border-gold px-7 py-3 font-bold text-gold-600 hover:bg-gold-50">More articles</Link>
          </div>
        </div>
      </article>
    </>
  )
}
