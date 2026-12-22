import { useCallback, useEffect, useState } from "react"
import appwriteService from "../appwrite/config"
import { friendlyError } from "../lib/errors"

export default function usePosts() {
  const [state, setState] = useState({ status: "loading", posts: [], error: "" })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let cancelled = false
    appwriteService
      .listPosts()
      .then((posts) => {
        if (!cancelled) setState({ status: "ready", posts, error: "" })
      })
      .catch((error) => {
        if (!cancelled) setState({ status: "error", posts: [], error: friendlyError(error) })
      })
    return () => {
      cancelled = true
    }
  }, [attempt])

  const reload = useCallback(() => {
    setState({ status: "loading", posts: [], error: "" })
    setAttempt((n) => n + 1)
  }, [])

  return { ...state, reload }
}
