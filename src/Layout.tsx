import { Link, useLocation } from 'react-router-dom'

const navClass = 'absolute z-20 text-4xl leading-none p-[3px] hover:text-white hover:bg-black cursor-pointer flex items-baseline gap-1'

function Dot() {
  return <span className="w-2 h-2 rounded-full bg-black inline-block flex-shrink-0" />
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation()
  const isEngineering = pathname.startsWith('/engineering')

  return (
    <div className="min-h-screen bg-white relative flex items-center justify-center p-[100px]">
      <Link to={isEngineering ? '/' : '/art'} className={`${navClass} text-2xl`} style={{ position: 'absolute', top: '2.5rem', left: 0, zIndex: 20 }}>{'<'}</Link>
      <Link to="/" className={`${navClass} top-0 left-0`}>
        {isEngineering ? 'andy wang engineering' : 'andy wang'}
        {(pathname === '/art' || pathname === '/engineering') && <Dot />}
      </Link>
      {isEngineering ? (
        <span className="group absolute z-20 text-4xl leading-none p-[3px] top-0 right-0 line-through cursor-default select-none">
          resume
          <span className="hidden group-hover:block absolute top-full right-0 mt-1 whitespace-nowrap bg-black text-white text-sm leading-none no-underline px-2 py-1.5 [text-decoration:none]">
            not giving that away so easy!
          </span>
        </span>
      ) : (
        <Link to="/art/works" className={`${navClass} top-0 right-0`}>
          {pathname === '/art/works' && <Dot />}
          works
        </Link>
      )}
      {!isEngineering && (
        <Link to="/art/about" className={`${navClass} bottom-0 left-0`}>
          about
          {pathname === '/art/about' && <Dot />}
        </Link>
      )}
      {/* TODO: re-enable projects link
      {isEngineering && (
        <Link to="/engineering/projects" className={`${navClass} bottom-0 right-0`}>
          {pathname.startsWith('/engineering/projects') && <Dot />}
          projects
        </Link>
      )}
      */}
      {children}
    </div>
  )
}
