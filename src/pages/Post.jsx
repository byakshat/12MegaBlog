import { useMemo, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { useSelector } from "react-redux"
import parse from "html-react-parser"
import appwriteService from "../appwrite/config"
import { Button, Container, Cover } from "../components"
import { ErrorBanner, Message, Spinner } from "../components/Status"
import usePost from "../hooks/usePost"
import buttonClass from "../lib/buttonClass"
import { friendlyError } from "../lib/errors"
import { formatDate, readMinutes } from "../lib/post"
import { sanitizeHtml } from "../lib/sanitize"
import NotFound from "./NotFound"

export default function Post() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const userData = useSelector((state) => state.auth.userData)
  const { status, post, error } = usePost(slug)
  const [confirming, setConfirming] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState("")

  const body = useMemo(() => (post ? parse(sanitizeHtml(post.content)) : null), [post])

  if (status === "loading") return <Spinner />
  if (status === "error") return <Message title="Could not load the post" text={error} />

  const isAuthor = Boolean(post && userData && post.userId === userData.$id)
  if (status === "missing" || (post.status !== "active" && !isAuthor)) {
    return <NotFound title="Post not found" text="It may have been removed, or it is not published yet." />
  }

  const deletePost = async () => {
    setDeleting(true)
    setDeleteError("")
    try {
      await appwriteService.deletePost(post.$id)
      appwriteService.deleteFile(post.featuredImage)
      navigate("/my-posts", { replace: true })
    } catch (err) {
      setDeleteError(friendlyError(err))
      setDeleting(false)
    }
  }

  return (
    <article className="py-10">
      <Container className="max-w-3xl">
        <Link to="/" className="inline-flex min-h-[44px] items-center text-sm font-bold text-brand hover:underline">
          ← All posts
        </Link>
        {post.status !== "active" && (
          <p className="mt-2 block w-fit rounded-full bg-sun px-3 py-1 text-xs font-bold text-ink">
            Draft: only you can see this
          </p>
        )}
        <h1 className="mt-3 break-words text-4xl font-extrabold leading-tight tracking-tight text-ink sm:text-5xl">
          {post.title}
        </h1>
        <p className="mt-4 text-ink-soft">
          {formatDate(post.$createdAt)} · {readMinutes(post.content)} min read
        </p>

        {isAuthor && (
          <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl bg-brand-tint p-4">
            <span className="mr-auto text-sm font-bold text-ink">You wrote this post</span>
            {confirming ? (
              <>
                <span className="text-sm text-ink">Delete it for good?</span>
                <Button variant="danger" disabled={deleting} onClick={deletePost}>
                  {deleting ? "Deleting…" : "Yes, delete"}
                </Button>
                <Button variant="outline" disabled={deleting} onClick={() => setConfirming(false)}>
                  Cancel
                </Button>
              </>
            ) : (
              <>
                <Link to={`/edit-post/${post.$id}`} className={buttonClass("dark")}>
                  Edit
                </Link>
                <Button variant="outline" onClick={() => setConfirming(true)}>
                  Delete
                </Button>
              </>
            )}
          </div>
        )}
        {deleteError && (
          <div className="mt-4">
            <ErrorBanner>{deleteError}</ErrorBanner>
          </div>
        )}

        <Cover
          fileId={post.featuredImage}
          title={post.title}
          className="mt-8 aspect-[16/9] w-full rounded-3xl shadow-card"
        />
        <div className="post-body mt-10">{body}</div>
      </Container>
    </article>
  )
}
