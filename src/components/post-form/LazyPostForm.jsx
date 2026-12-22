import { Suspense, lazy } from "react"
import { Spinner } from "../Status"

// the editor is heavy, so it is downloaded only when someone opens a write or edit page
const PostForm = lazy(() => import("./PostForm"))

export default function LazyPostForm(props) {
  return (
    <Suspense fallback={<Spinner label="Loading editor" />}>
      <PostForm {...props} />
    </Suspense>
  )
}
