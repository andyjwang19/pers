import { useEffect, useState } from 'react'
import { artWorks, type ArtWork } from '../data/art'

const imgSrc = (name: string) => `${import.meta.env.BASE_URL}art/${name}`

function hostname(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

export default function Works() {
  const [open, setOpen] = useState<ArtWork | null>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <div className="fixed inset-0 z-10 overflow-y-auto">
        <div
          className="columns-3 gap-4 mx-auto"
          style={{ width: 'min(960px, calc(100vw - 200px))', paddingTop: '100px', paddingBottom: '100px' }}
        >
          {artWorks.map((work) => (
            <button
              key={work.title}
              type="button"
              onClick={() => setOpen(work)}
              className="block w-full mb-4 break-inside-avoid cursor-pointer"
              aria-label={work.title}
            >
              <img src={imgSrc(work.images[0])} alt={work.title} className="block w-full h-auto" />
            </button>
          ))}
        </div>
      </div>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(null)} />
          <div
            role="dialog"
            aria-label={open.title}
            className="fixed z-50 bg-white flex flex-col border-8 border-black"
            style={{
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: 'min(720px, calc(100vw - 80px))',
              maxHeight: 'calc(100vh - 80px)',
            }}
          >
            <div className="overflow-y-auto min-h-0 flex flex-col gap-8 p-10">
              {open.video ? (
                <video
                  src={`${import.meta.env.BASE_URL}${open.video}`}
                  poster={imgSrc(open.images[0])}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="block h-auto w-auto max-w-full mx-auto"
                  style={{ maxHeight: 'calc(100vh - 80px - 160px - 16px - 74px)' }}
                />
              ) : (
                open.images.map((img) => (
                  <img
                    key={img}
                    src={imgSrc(img)}
                    alt={open.title}
                    className={open.images.length === 1 ? 'block h-auto w-auto max-w-full mx-auto object-contain' : 'block w-full h-auto'}
                    style={open.images.length === 1 ? { maxHeight: 'calc(100vh - 80px - 160px - 16px - 74px)' } : undefined}
                  />
                ))
              )}
            </div>
            <div className="flex items-baseline justify-between gap-4 border-t-8 border-black px-10 py-5">
              <span className="text-lg leading-tight">
                {open.title}
                {open.year && ` (${open.year})`}
              </span>
              {open.url && (
                <a
                  href={open.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm underline hover:bg-black hover:text-white"
                >
                  {hostname(open.url)}
                </a>
              )}
            </div>
          </div>
        </>
      )}
    </>
  )
}
