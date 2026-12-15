import PageHeader from '../components/PageHeader'
import BlogGrid from '../components/BlogGrid'
import { usePageTitle } from '../hooks/usePageTitle'

export default function Blog() {
  usePageTitle('Blog')
  return (
    <>
      <PageHeader title="Blog" subtitle="Explore tips, latest updates and valuable insights to make smarter financial decisions." />
      <section className="px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <BlogGrid />
        </div>
      </section>
    </>
  )
}
