import { useState } from "react"
import { Link, useSearchParams } from "react-router-dom"
import { useSelector } from "react-redux"
import { Button, Container, Cover, PostCard } from "../components"
import { CardSkeleton, Message } from "../components/Status"
import usePosts from "../hooks/usePosts"
import buttonClass from "../lib/buttonClass"
import { useHeroMotion, useReveal } from "../lib/motion"
import { POSTS_PER_PAGE, excerpt, formatDate, plainText, readMinutes } from "../lib/post"

function Hero({ loggedIn, query, onSearch }) {
  const scope = useHeroMotion()
  return (
    <section ref={scope} className="relative overflow-hidden rounded-b-[40px] bg-brand-tint">
      <svg
        aria-hidden="true"
        viewBox="0 0 1280 480"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        <g data-float>
          <circle cx="90" cy="380" r="120" fill="#ffe27a" />
        </g>
        <g data-float>
          <rect x="1060" y="250" width="200" height="200" rx="40" fill="#ffc2d4" transform="rotate(18 1160 350)" />
        </g>
        <g data-float>
          <circle cx="1190" cy="90" r="60" fill="#b8f0d8" />
        </g>
        <g data-float>
          <rect x="150" y="70" width="90" height="90" rx="20" fill="#d3caff" transform="rotate(-16 195 115)" />
        </g>
      </svg>
      <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-6 px-5 py-16 text-center sm:py-20">
        <h1 data-enter className="text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl">
          Read something good. <span className="text-brand">Write something better.</span>
        </h1>
        <p data-enter className="max-w-xl text-lg text-ink-soft">
          Posts from people sharing what they learned. Add your own in a few minutes.
        </p>
        <form
          data-enter
          role="search"
          onSubmit={(event) => event.preventDefault()}
          className="flex w-full max-w-xl gap-2 rounded-full bg-white p-2 shadow-lift"
        >
          <label htmlFor="post-search" className="sr-only">
            Search posts
          </label>
          <input
            id="post-search"
            type="search"
            value={query}
            onChange={(event) => onSearch(event.target.value)}
            placeholder="Search posts"
            className="min-h-[48px] min-w-0 flex-1 rounded-full bg-white px-4 text-ink outline-none placeholder:text-ink-soft/70"
          />
          <Link to={loggedIn ? "/add-post" : "/signup"} className={buttonClass("primary", "px-6")}>
            {loggedIn ? "Write a post" : "Start writing"}
          </Link>
        </form>
      </div>
    </section>
  )
}

function Featured({ post }) {
  const ref = useReveal()
  return (
    <Link
      ref={ref}
      to={`/post/${post.$id}`}
      className="group grid overflow-hidden rounded-[28px] bg-white shadow-lift focus:outline-none focus-visible:ring-2 focus-visible:ring-brand md:grid-cols-2"
    >
      <Cover fileId={post.featuredImage} title={post.title} className="aspect-[16/10] h-full w-full md:aspect-auto md:min-h-[340px]" />
      <div className="flex flex-col justify-center gap-4 p-8 sm:p-11">
        <span className="self-start rounded-full bg-brand-tint px-3.5 py-1.5 text-sm font-bold text-brand">
          Latest post
        </span>
        <h2 className="break-words text-3xl font-extrabold leading-tight tracking-tight text-ink group-hover:text-brand sm:text-4xl">
          {post.title}
        </h2>
        <p className="text-[17px] leading-relaxed text-ink-soft">{excerpt(post.content, 180)}</p>
        <p className="text-sm text-ink-soft">
          {formatDate(post.$createdAt)} · {readMinutes(post.content)} min read
        </p>
      </div>
    </Link>
  )
}

function Home() {
  const loggedIn = useSelector((state) => state.auth.status)
  const { status, posts, error, reload } = usePosts()
  const [params, setParams] = useSearchParams()
  const [visible, setVisible] = useState(POSTS_PER_PAGE)

  const query = params.get("q") || ""
  const oldestFirst = params.get("sort") === "oldest"

  const update = (key, value) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
    setVisible(POSTS_PER_PAGE)
  }

  const needle = query.trim().toLowerCase()
  let list = posts.filter((post) => post.status === "active")
  if (needle) {
    list = list.filter(
      (post) =>
        post.title.toLowerCase().includes(needle) || plainText(post.content).toLowerCase().includes(needle)
    )
  }
  if (oldestFirst) list = [...list].reverse()

  const showFeatured = status === "ready" && list.length > 0 && needle === "" && !oldestFirst
  const featured = showFeatured ? list[0] : null
  const rest = showFeatured ? list.slice(1) : list
  const shown = rest.slice(0, visible)

  const sortClass = (active) =>
    `flex min-h-[44px] items-center rounded-full px-4 text-sm font-bold transition-colors ${
      active ? "bg-ink text-white" : "bg-[#f4f3f8] text-ink-soft hover:text-ink"
    }`

  return (
    <>
      <Hero loggedIn={loggedIn} query={query} onSearch={(value) => update("q", value)} />
      <Container className="flex flex-col gap-14 py-14">
        {featured && <Featured post={featured} />}

        <section aria-labelledby="posts-heading" className="flex flex-col gap-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 id="posts-heading" className="mr-auto text-3xl font-extrabold tracking-tight text-ink">
              {needle ? `Results for "${query.trim()}"` : featured ? "More posts" : "Posts"}
            </h2>
            <button type="button" aria-pressed={!oldestFirst} className={sortClass(!oldestFirst)} onClick={() => update("sort", "")}>
              Newest
            </button>
            <button type="button" aria-pressed={oldestFirst} className={sortClass(oldestFirst)} onClick={() => update("sort", "oldest")}>
              Oldest
            </button>
          </div>

          {status === "error" && (
            <Message title="Could not load posts" text={error} actionLabel="Try again" onAction={reload} />
          )}
          {status === "ready" && list.length === 0 && (
            <Message
              title={needle ? "No posts match that search" : "No posts yet"}
              text={needle ? "Try a different word." : "Be the first one to write something."}
              actionLabel={needle ? "Clear search" : undefined}
              onAction={() => update("q", "")}
            />
          )}
          {status === "ready" && list.length === 1 && featured && (
            <p className="text-ink-soft">That is the only post so far.</p>
          )}

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {status === "loading" && [0, 1, 2].map((n) => <CardSkeleton key={n} />)}
            {shown.map((post) => (
              <PostCard key={post.$id} {...post} />
            ))}
          </div>

          {rest.length > visible && (
            <Button variant="outline" className="self-center" onClick={() => setVisible((n) => n + POSTS_PER_PAGE)}>
              Show more posts
            </Button>
          )}
        </section>
      </Container>
    </>
  )
}

export default Home
