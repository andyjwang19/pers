export default function Engineering() {
  return (
    <div className="flex items-center gap-12" style={{ maxHeight: 'calc(100vh - 200px)' }}>
      <img
        src={`${import.meta.env.BASE_URL}andy_engineering.jpeg`}
        alt="Andy Wang"
        className="object-cover rounded-sm flex-shrink-0"
        style={{ height: '280px', width: '241px' }}
      />
      <p className="text-lg leading-relaxed max-w-[320px]">
        I'm a software and product engineer based in beautiful beautiful New York City.
        <br />
        <br />
        I am surrounded by awesome people at the product team at Spur, where we are building some
        cool shit and having a blast!
      </p>
    </div>
  )
}
