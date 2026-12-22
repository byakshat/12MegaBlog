import { Link } from "react-router-dom"
import Cover from "./Cover"
import { useReveal } from "../lib/motion"
import { excerpt, formatDate, readMinutes } from "../lib/post"

function PostCard({ $id, title, content, featuredImage, status, $createdAt, showStatus = false }) {
  const ref = useReveal()
  return (
    <Link
      ref={ref}
      to={`/post/${$id}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-card transition duration-200 hover:-translate-y-1 hover:shadow-lift focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
    >
      <div className="relative">
        <Cover fileId={featuredImage} title={title} className="aspect-[16/10] w-full" />
        {showStatus && (
          <span
            className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold ${
              status === "active" ? "bg-mint text-ink" : "bg-sun text-ink"
            }`}
          >
            {status === "active" ? "Published" : "Draft"}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-6">
        <h3 className="text-xl font-extrabold leading-snug text-ink group-hover:text-brand">{title}</h3>
        <p className="text-[15px] leading-relaxed text-ink-soft">{excerpt(content, 110)}</p>
        <p className="mt-auto pt-1 text-sm text-ink-soft">
          {formatDate($createdAt)} · {readMinutes(content)} min read
        </p>
      </div>
    </Link>
  )
}

export default PostCard
