const VARIANTS = {
  primary: "bg-brand text-white hover:bg-brand-dark",
  dark: "bg-ink text-white hover:bg-black",
  light: "bg-white text-ink hover:bg-brand-tint",
  outline: "border border-line bg-white text-ink hover:border-ink",
  danger: "bg-danger text-white hover:bg-red-800",
}

export default function buttonClass(variant = "primary", className = "") {
  return `inline-flex min-h-[44px] items-center justify-center rounded-full px-5 text-[15px] font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 ${VARIANTS[variant]} ${className}`
}
