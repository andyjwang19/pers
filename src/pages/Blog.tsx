import { Link } from 'react-router-dom'

const size = '42vh'
const navClass =
  'absolute z-20 text-4xl leading-none p-[3px] hover:text-white hover:bg-black cursor-pointer flex items-baseline gap-1'

const posts: { title: string; date?: string; excerpt?: string }[] = [
  { title: 'Jenůfa Met Opera Closing Night Review' },
]

export default function Blog() {
  return (
    <div className="min-h-screen bg-white relative flex items-center justify-center">
      <Link
        to="/"
        className={`${navClass} text-2xl`}
        style={{ position: 'absolute', top: '2.5rem', left: 0, zIndex: 20 }}
      >
        {'<'}
      </Link>
      <Link to="/" className={`${navClass} top-0 left-0`}>
        andy wang blog
        <span className="w-2 h-2 rounded-full bg-black inline-block flex-shrink-0" />
      </Link>
      <div className="flex items-stretch gap-8" style={{ height: size }}>
        <img
          src={`${import.meta.env.BASE_URL}afternoon_sq.png`}
          alt="Afternoon"
          className="flex-shrink-0 object-cover"
          style={{ height: size, width: size }}
        />
        <div className="overflow-y-auto pr-4" style={{ height: size, width: 'min(294px, 30vw)' }}>
          <ul className="flex flex-col gap-6">
            {posts.map((post) => (
              <li key={post.title}>
                <h2 className="text-sm leading-snug">{post.title}</h2>
                {post.date && <div className="text-xs opacity-60">{post.date}</div>}
                {post.excerpt && <p className="text-xs italic mt-1">{post.excerpt}...</p>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
