import { Link } from 'react-router-dom'

const linkClass = 'text-4xl leading-none p-[3px] hover:text-white hover:bg-black'

export default function Splash() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <Link to="/engineering" className={linkClass}>andy wang</Link>
        <div className="relative flex items-center justify-center" style={{ height: '35vh', width: '35vh' }}>
          <video
            src={`${import.meta.env.BASE_URL}GrowingFlowers_last4min_compressed.mp4`}
            autoPlay
            loop
            muted
            playsInline
            className="object-cover"
            style={{ height: '35vh', width: '35vh' }}
          />
          <Link to="/art" className={`${linkClass} absolute left-full ml-8 whitespace-nowrap`}>art</Link>
        </div>
        <Link to="/engineering" className={linkClass}>engineering</Link>
      </div>
    </div>
  )
}
