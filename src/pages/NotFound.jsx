import { Link } from "react-router-dom"
import buttonClass from "../lib/buttonClass"
import { Message } from "../components/Status"

function NotFound({ title = "Page not found", text = "The link may be wrong, or the page was removed." }) {
  return (
    <Message title={title} text={text}>
      <Link to="/" className={buttonClass("primary", "mt-2")}>
        Back to home
      </Link>
    </Message>
  )
}

export default NotFound
