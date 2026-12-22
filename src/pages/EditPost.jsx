import { useParams } from "react-router-dom"
import { useSelector } from "react-redux"
import { Container } from "../components"
import PostForm from "../components/post-form/LazyPostForm"
import { Message, Spinner } from "../components/Status"
import usePost from "../hooks/usePost"
import NotFound from "./NotFound"

function EditPost() {
  const { slug } = useParams()
  const userData = useSelector((state) => state.auth.userData)
  const { status, post, error } = usePost(slug)

  if (status === "loading") return <Spinner />
  if (status === "error") return <Message title="Could not load the post" text={error} />
  if (status === "missing") return <NotFound title="Post not found" />
  if (post.userId !== userData?.$id) {
    return <NotFound title="This is not your post" text="You can only edit posts you wrote." />
  }

  return (
    <Container className="py-10">
      <h1 className="mb-8 text-4xl font-extrabold tracking-tight text-ink">Edit post</h1>
      <PostForm post={post} />
    </Container>
  )
}

export default EditPost
