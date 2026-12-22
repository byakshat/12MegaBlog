import { useReveal } from "../lib/motion"

function AuthCard({ title, children, footer }) {
  const ref = useReveal()
  return (
    <div className="relative overflow-hidden bg-brand-tint px-5 py-14 sm:py-20">
      <svg
        aria-hidden="true"
        viewBox="0 0 1280 560"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        <circle cx="120" cy="430" r="120" fill="#ffe27a" />
        <rect x="1040" y="290" width="200" height="200" rx="40" fill="#ffc2d4" transform="rotate(18 1140 390)" />
        <circle cx="1150" cy="110" r="60" fill="#b8f0d8" />
      </svg>
      <div ref={ref} className="relative mx-auto w-full max-w-md rounded-3xl bg-white p-8 shadow-lift sm:p-10">
        <h1 className="text-3xl font-extrabold tracking-tight text-ink">{title}</h1>
        <p className="mt-2 text-ink-soft">{footer}</p>
        {children}
      </div>
    </div>
  )
}

export default AuthCard
