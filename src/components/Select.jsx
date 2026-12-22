import React, { useId } from "react"

function Select({ options, label, className = "", ...props }, ref) {
  const id = useId()
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="mb-1.5 inline-block text-sm font-bold text-ink">
          {label}
        </label>
      )}
      <select
        {...props}
        id={id}
        ref={ref}
        className={`min-h-[48px] w-full rounded-xl border border-line bg-white px-4 text-ink outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/20 ${className}`}
      >
        {options?.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}

export default React.forwardRef(Select)
