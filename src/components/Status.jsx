import Button from "./Button"

export function Spinner({ label = "Loading" }) {
  return (
    <div role="status" className="flex flex-col items-center gap-3 py-24 text-ink-soft">
      <span
        aria-hidden="true"
        className="h-9 w-9 animate-spin rounded-full border-4 border-brand-tint border-t-brand motion-reduce:animate-none"
      />
      <span className="text-sm font-medium">{label}</span>
    </div>
  )
}

export function Message({ title, text, actionLabel, onAction, children }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-3 py-20 text-center">
      <h2 className="text-2xl font-extrabold text-ink">{title}</h2>
      {text && <p className="text-ink-soft">{text}</p>}
      {actionLabel && (
        <Button className="mt-2" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
      {children}
    </div>
  )
}

export function CardSkeleton() {
  return (
    <div aria-hidden="true" className="overflow-hidden rounded-3xl bg-white shadow-card">
      <div className="aspect-[16/10] w-full animate-pulse bg-brand-tint motion-reduce:animate-none" />
      <div className="flex flex-col gap-3 p-6">
        <div className="h-5 w-4/5 animate-pulse rounded bg-brand-tint motion-reduce:animate-none" />
        <div className="h-4 w-full animate-pulse rounded bg-brand-tint motion-reduce:animate-none" />
        <div className="h-4 w-1/3 animate-pulse rounded bg-brand-tint motion-reduce:animate-none" />
      </div>
    </div>
  )
}

export function ErrorBanner({ children }) {
  if (!children) return null
  return (
    <p role="alert" className="rounded-xl border border-danger/30 bg-red-50 px-4 py-3 text-sm font-medium text-danger">
      {children}
    </p>
  )
}
