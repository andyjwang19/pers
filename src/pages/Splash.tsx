import { Link } from 'react-router-dom'
import { useVideoSlotRef } from '../SharedVideo'

const linkClass = 'text-4xl leading-none p-[3px] hover:text-white hover:bg-black'

export default function Splash() {
  const slotRef = useVideoSlotRef()

  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <Link to="/engineering" className={linkClass}>andy wang</Link>
        <div className="relative flex items-center justify-center" style={{ height: '35vh', width: 'calc(35vh * 16 / 9)' }}>
          <div ref={slotRef} style={{ height: '35vh', width: 'calc(35vh * 16 / 9)', flexShrink: 0 }} />
          <Link to="/art" className={`${linkClass} absolute left-full ml-8 whitespace-nowrap`}>art</Link>
        </div>
        <Link to="/engineering" className={linkClass}>engineering</Link>
      </div>
    </div>
  )
}
