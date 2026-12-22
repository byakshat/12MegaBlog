import React, { useId } from "react"

const Input = React.forwardRef(function Input(
  { label, type = "text", className = "", error, hint, ...props },
  ref
) {
  const id = useId()
  return (
    <div className="w-full">
      {label && (
        <label className="mb-1.5 inline-block text-sm font-bold text-ink" htmlFor={id}>
          {label}
        </label>
      )}
      <input
        type={type}
        id={id}
        ref={ref}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`min-h-[48px] w-full rounded-xl border bg-white px-4 text-ink outline-none transition-colors placeholder:text-ink-soft/70 focus:border-brand focus:ring-2 focus:ring-brand/20 ${
          error ? "border-danger" : "border-line"
        } ${className}`}
        {...props}
      />
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-danger">
          {error}
        </p>
      ) : (
        hint && <p className="mt-1.5 text-sm text-ink-soft">{hint}</p>
      )}
    </div>
  )
})

export default Input
