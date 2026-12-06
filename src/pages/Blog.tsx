import { Link } from 'react-router-dom'

const size = '60vh'
const navClass =
  'absolute z-20 text-4xl leading-none p-[3px] hover:text-white hover:bg-black cursor-pointer flex items-baseline gap-1'

const posts = [
  { title: 'Notes on painting a blue pot', date: 'Nov 28, 2026', excerpt: 'I spent three afternoons chasing the light on a ceramic pot and learned that' },
  { title: 'Why I keep building small things', date: 'Nov 14, 2026', excerpt: 'Every few weeks I start a tiny project with no goal other than finishing it and' },
  { title: 'Product engineering at a startup', date: 'Oct 30, 2026', excerpt: 'The best part of being early is that the distance between an idea and a user is' },
  { title: 'Growing flowers on a shirt', date: 'Oct 12, 2026', excerpt: 'The video started as a way to document the process, but somewhere along the way' },
  { title: 'Living in New York, a year in', date: 'Sep 25, 2026', excerpt: 'There is a particular kind of tired that comes from walking everywhere, and' },
  { title: 'What I learned shipping AI features', date: 'Sep 3, 2026', excerpt: 'Evals are boring until the day one of them catches a regression you would have' },
  { title: 'A short guide to oil paint', date: 'Aug 17, 2026', excerpt: 'Start with fewer colors than you think you need, then mix everything from' },
  { title: 'Spring show recap', date: 'Jul 21, 2026', excerpt: 'Performing in front of friends is terrifying and wonderful in roughly equal parts and' },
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
      <div className="flex items-stretch gap-12" style={{ height: size }}>
        <img
          src={`${import.meta.env.BASE_URL}afternoon_sq.png`}
          alt="Afternoon"
          className="flex-shrink-0 object-cover"
          style={{ height: size, width: size }}
        />
        <div className="overflow-y-auto pr-4" style={{ height: size, width: 'min(420px, 40vw)' }}>
          <ul className="flex flex-col gap-8">
            {posts.map((post) => (
              <li key={post.title}>
                <h2 className="text-lg leading-snug">{post.title}</h2>
                <div className="text-sm opacity-60">{post.date}</div>
                <p className="text-sm italic mt-1">{post.excerpt}...</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
