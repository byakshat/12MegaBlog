function Button({
  children,
  type = 'button',
  bgColor = 'bg-ink-800 hover:bg-ink-900',
  textColor = 'text-paper',
  className = '',
  ...props
}) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-medium shadow-sm transition duration-150 hover:shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-marigold-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${bgColor} ${textColor} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button