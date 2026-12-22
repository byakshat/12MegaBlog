import { Container } from "../components"
import PostForm from "../components/post-form/LazyPostForm"

function AddPost() {
  return (
    <Container className="py-10">
      <h1 className="mb-8 text-4xl font-extrabold tracking-tight text-ink">Write a post</h1>
      <PostForm />
    </Container>
  )
}

export default AddPost
