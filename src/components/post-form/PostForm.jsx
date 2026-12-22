import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom"
import { useSelector } from "react-redux"
import appwriteService from "../../appwrite/config"
import { friendlyError } from "../../lib/errors"
import { IMAGE_TYPES, MAX_CONTENT_CHARS, checkImage, makePostId, plainText } from "../../lib/post"
import Button from "../Button"
import Cover from "../Cover"
import Input from "../Input"
import RTE from "../RTE"
import Select from "../Select"
import { ErrorBanner } from "../Status"

const STATUS_OPTIONS = [
  { value: "active", label: "Published (everyone can read)" },
  { value: "inactive", label: "Draft (only you can see)" },
]

export default function PostForm({ post }) {
  const navigate = useNavigate()
  const userData = useSelector((state) => state.auth.userData)
  const [error, setError] = useState("")
  const [preview, setPreview] = useState("")
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      title: post?.title || "",
      content: post?.content || "",
      status: post?.status || "active",
    },
  })

  useEffect(() => () => preview && URL.revokeObjectURL(preview), [preview])

  const submit = async (data) => {
    setError("")
    const file = data.image?.[0]
    let uploaded = null
    try {
      if (file) uploaded = await appwriteService.uploadFile(file, userData.$id)
      const fields = {
        title: data.title.trim(),
        content: data.content,
        status: data.status,
        userId: userData.$id,
        featuredImage: uploaded ? uploaded.$id : post?.featuredImage,
      }
      const saved = post
        ? await appwriteService.updatePost(post.$id, fields)
        : await appwriteService.createPost(makePostId(fields.title), fields)
      // the old image is removed only after the post points at the new one
      if (post && uploaded) appwriteService.deleteFile(post.featuredImage)
      navigate(`/post/${saved.$id}`)
    } catch (err) {
      if (uploaded) appwriteService.deleteFile(uploaded.$id)
      setError(friendlyError(err))
    }
  }

  return (
    <form onSubmit={handleSubmit(submit)} noValidate className="grid gap-8 lg:grid-cols-3">
      <div className="flex flex-col gap-5 lg:col-span-2">
        <ErrorBanner>{error}</ErrorBanner>
        <Input
          label="Title"
          placeholder="What is this post about?"
          error={errors.title?.message}
          {...register("title", {
            validate: (value) => value.trim().length > 0 || "Give your post a title.",
            maxLength: { value: 120, message: "Keep the title under 120 characters." },
          })}
        />
        <RTE
          label="Content"
          name="content"
          control={control}
          defaultValue={post?.content || ""}
          error={errors.content?.message}
          rules={{
            validate: (value = "") => {
              if (plainText(value).length === 0 && !/<img/i.test(value)) return "Write something before saving."
              if (value.length > MAX_CONTENT_CHARS) return "This post is too long. Please shorten it a little."
              return true
            },
          }}
        />
      </div>

      <aside className="flex flex-col gap-5">
        <div>
          <Input
            label="Cover image"
            type="file"
            accept={IMAGE_TYPES.join(",")}
            hint="PNG, JPG, GIF or WebP, up to 5 MB."
            error={errors.image?.message}
            className="py-2.5 file:mr-3 file:rounded-full file:border-0 file:bg-brand-tint file:px-4 file:py-1.5 file:text-sm file:font-bold file:text-brand"
            {...register("image", {
              validate: (files) => {
                const file = files?.[0]
                if (!file && post) return true
                return checkImage(file) || true
              },
              onChange: (event) => {
                const file = event.target.files?.[0]
                setPreview(file ? URL.createObjectURL(file) : "")
              },
            })}
          />
          <div className="mt-3 overflow-hidden rounded-2xl border border-line">
            {preview ? (
              <img src={preview} alt="Selected cover preview" className="aspect-[16/10] w-full object-cover" />
            ) : (
              <Cover fileId={post?.featuredImage} title={post?.title || "new"} className="aspect-[16/10] w-full" />
            )}
          </div>
        </div>
        <Select label="Visibility" options={STATUS_OPTIONS} {...register("status", { required: true })} />
        <Button type="submit" disabled={isSubmitting} className="w-full">
          {isSubmitting ? "Saving…" : post ? "Save changes" : "Publish post"}
        </Button>
        <Button variant="outline" disabled={isSubmitting} className="w-full" onClick={() => navigate(-1)}>
          Cancel
        </Button>
      </aside>
    </form>
  )
}
