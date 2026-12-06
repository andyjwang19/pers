import { Link } from 'react-router-dom'
import { useVideoSlotRef } from '../SharedVideo'

const navClass = 'absolute text-4xl leading-none p-[3px] text-white hover:text-black hover:bg-white cursor-pointer'

export default function Home() {
  const slotRef = useVideoSlotRef()

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-[100px]">
      <div className="relative">
        <Link to="/art" className={`${navClass} top-0 left-0`}>andy wang</Link>
        <Link to="/art/works" className={`${navClass} top-0 right-0`}>works</Link>
        <Link to="/art/about" className={`${navClass} bottom-0 left-0`}>about</Link>
        <Link to="/engineering" className={`${navClass} bottom-0 right-0`}>engineering</Link>
        <Link to="/" className={`${navClass} text-2xl`} style={{ position: 'absolute', top: '2.5rem', left: 0 }}>{'<'}</Link>
        <div
          ref={slotRef}
          style={{
            width: '500px',
            aspectRatio: '1280 / 720',
            maxWidth: 'calc(100vw - 200px)',
            maxHeight: 'calc(100vh - 200px)',
            display: 'block',
          }}
        />
      </div>
    </div>
  )
}
