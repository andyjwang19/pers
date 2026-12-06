export default function Engineering() {
  return (
    <div className="flex items-center gap-12" style={{ maxHeight: 'calc(100vh - 200px)' }}>
      <img
        src={`${import.meta.env.BASE_URL}andy_engineering.jpeg`}
        alt="Andy Wang"
        className="object-cover rounded-sm flex-shrink-0"
        style={{ height: '280px', width: 'auto' }}
      />
      <p className="text-lg leading-relaxed max-w-[320px]">
        I'm a software and product engineer based in beautiful beautiful New York City. I am on the
        product team at Spur, building some cool shit!
      </p>
    </div>
  )
}
