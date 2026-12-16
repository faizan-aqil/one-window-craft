import { Link, useParams } from 'react-router-dom'
import { FaArrowLeft } from 'react-icons/fa'
import usePageTitle from '../hooks/usePageTitle.js'
import PageHero from '../components/PageHero.jsx'
import CtaBanner from '../components/CtaBanner.jsx'
import NotFound from './NotFound.jsx'
import { useSite } from '../context/SiteContext.jsx'

export default function BlogPost() {
  const { slug } = useParams()
  const { posts } = useSite()
  const post = posts.find((p) => p.slug === slug)
  usePageTitle(post?.title)
  if (!post) return <NotFound />
  return (
    <>
      <PageHero art="blog" eyebrow={`${post.category} · ${post.date}`} title={post.title} />
      <article className="section-wrap mx-auto max-w-3xl">
        {post.body.map((para, i) => (
          <p key={i} className="mb-5 mt-0 text-base leading-[1.85] text-[#34496e]">{para}</p>
        ))}
        <Link to="/blog" className="mt-4 inline-flex items-center gap-2 text-sm font-extrabold text-brand"><FaArrowLeft className="text-xs" /> Back to blog</Link>
      </article>
      <CtaBanner />
    </>
  )
}
