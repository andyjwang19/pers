import { Link } from 'react-router-dom'
import { useVideoSlotRef } from '../SharedVideo'

const navClass = 'absolute z-10 text-4xl leading-none p-[3px] text-white hover:text-black hover:bg-white cursor-pointer'

export default function Home() {
  const slotRef = useVideoSlotRef()

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-[100px]">
      <div className="relative">
        <Link to="/art" className={`${navClass} top-0 left-0`}>andy wang</Link>
        <Link to="/art/works" className={`${navClass} top-0 right-0`}>works</Link>
        <Link to="/art/about" className={`${navClass} bottom-0 left-0`}>about</Link>
        <Link to="/engineering" className={`${navClass} bottom-0 right-0`}>engineering</Link>
        <Link to="/" className={`${navClass} text-2xl`} style={{ position: 'absolute', top: '2.5rem', left: 0, zIndex: 10 }}>{'<'}</Link>
        <div
          ref={slotRef}
          style={{
            height: '35vh',
            width: 'calc(35vh * 16 / 9)',
            flexShrink: 0,
          }}
        />
      </div>
    </div>
  )
}
