import React from 'react'

function Logo({ width = '100px', variant = 'light' }) {
  const isDark = variant === 'dark'
  return (
    <div className="flex items-center gap-2 select-none" style={{ width }}>
      <span
        className={`flex h-8 w-8 flex-none items-center justify-center rounded-md font-display text-base font-semibold ${
          isDark ? 'bg-marigold-400 text-ink-900' : 'bg-ink-800 text-marigold-400'
        }`}
      >
        M
      </span>
      <span
        className={`ink-stroke font-display text-lg font-semibold tracking-tight ${
          isDark ? 'text-paper' : 'text-ink-900'
        }`}
      >
        MegaBlog
      </span>
    </div>
  )
}

export default Logo