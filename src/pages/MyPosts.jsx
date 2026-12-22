import { Link } from "react-router-dom"
import { useSelector } from "react-redux"
import { Container, PostCard } from "../components"
import { CardSkeleton, Message } from "../components/Status"
import usePosts from "../hooks/usePosts"
import buttonClass from "../lib/buttonClass"

function MyPosts() {
  const userId = useSelector((state) => state.auth.userData?.$id)
  const { status, posts, error, reload } = usePosts()
  const mine = posts.filter((post) => post.userId === userId)

  return (
    <Container className="py-10">
      <div className="mb-8 flex flex-wrap items-center gap-4">
        <h1 className="mr-auto text-4xl font-extrabold tracking-tight text-ink">My posts</h1>
        <Link to="/add-post" className={buttonClass("primary")}>
          Write a post
        </Link>
      </div>

      {status === "error" && (
        <Message title="Could not load your posts" text={error} actionLabel="Try again" onAction={reload} />
      )}
      {status === "ready" && mine.length === 0 && (
        <Message title="Nothing here yet" text="Posts and drafts you write will show up here." />
      )}
      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {status === "loading" && [0, 1, 2].map((n) => <CardSkeleton key={n} />)}
        {mine.map((post) => (
          <PostCard key={post.$id} {...post} showStatus />
        ))}
      </div>
    </Container>
  )
}

export default MyPosts
