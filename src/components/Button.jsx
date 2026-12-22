import buttonClass from "../lib/buttonClass"

function Button({ children, type = "button", variant = "primary", className = "", ...props }) {
  return (
    <button type={type} className={buttonClass(variant, className)} {...props}>
      {children}
    </button>
  )
}

export default Button
