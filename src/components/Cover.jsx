import { useState } from "react"
import appwriteService from "../appwrite/config"

const PALETTES = [
  ["#ffe27a", "#ff8a5c", "#4b3bff"],
  ["#b8f0d8", "#1a1433", "#ffffff"],
  ["#ffc2d4", "#4b3bff", "#ffe27a"],
  ["#d3caff", "#4b3bff", "#ffe27a"],
  ["#1a1433", "#ffc2d4", "#b8f0d8"],
]

function pick(seed = "") {
  let sum = 0
  for (const char of seed) sum += char.charCodeAt(0)
  return PALETTES[sum % PALETTES.length]
}

// Shown when a post's image is missing or fails to load, so a card never has a broken image.
function Placeholder({ seed }) {
  const [bg, a, b] = pick(seed)
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 220"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
    >
      <rect width="400" height="220" fill={bg} />
      <circle cx="300" cy="60" r="90" fill={a} />
      <rect x="50" y="80" width="130" height="130" rx="26" fill={b} transform="rotate(14 115 145)" />
    </svg>
  )
}

function Cover({ fileId, title, className = "" }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className={`overflow-hidden bg-brand-tint ${className}`}>
      {fileId && !failed ? (
        <img
          src={appwriteService.getFileUrl(fileId)}
          alt=""
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <Placeholder seed={title} />
      )}
    </div>
  )
}

export default Cover
