import React from 'react'
import appwriteService from "../appwrite/config"
import { Link } from 'react-router-dom'

function PostCard({ $id, title, featuredImage }) {
  return (
    <Link to={`/post/${$id}`} className="group block">
      <div className="h-full overflow-hidden rounded-xl border border-ink-100 bg-white shadow-sm transition duration-200 group-hover:-translate-y-1 group-hover:shadow-md">
        <div className="aspect-[16/10] w-full overflow-hidden bg-ink-50">
          <img
            src={appwriteService.getFilePreview(featuredImage)}
            alt={title}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        </div>
        <div className="p-4">
          <h2 className="font-display text-lg font-semibold leading-snug text-ink-900 group-hover:text-moss-600">
            {title}
          </h2>
        </div>
      </div>
    </Link>
  )
}

export default PostCard