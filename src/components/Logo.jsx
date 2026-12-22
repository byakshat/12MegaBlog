function Logo({ variant = "light" }) {
  const onDark = variant === "dark"
  return (
    <span className="flex select-none items-center gap-2.5">
      <span
        aria-hidden="true"
        className={`flex h-9 w-9 flex-none items-center justify-center rounded-full text-[17px] font-extrabold ${
          onDark ? "bg-white text-ink" : "bg-brand text-white"
        }`}
      >
        M
      </span>
      <span className={`text-xl font-extrabold tracking-tight ${onDark ? "text-white" : "text-ink"}`}>
        MegaBlog
      </span>
    </span>
  )
}

export default Logo
