import { useEffect, useState } from "react"
import appwriteService from "../appwrite/config"
import { friendlyError } from "../lib/errors"

export default function usePost(id) {
  const [state, setState] = useState({ id, status: "loading", post: null, error: "" })

  useEffect(() => {
    let cancelled = false
    appwriteService
      .getPost(id)
      .then((post) => {
        if (!cancelled) setState({ id, status: post ? "ready" : "missing", post, error: "" })
      })
      .catch((error) => {
        if (!cancelled) setState({ id, status: "error", post: null, error: friendlyError(error) })
      })
    return () => {
      cancelled = true
    }
  }, [id])

  // a result for a previous id is stale while the new one loads
  return state.id === id ? state : { id, status: "loading", post: null, error: "" }
}
