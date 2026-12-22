import { Editor } from "@tinymce/tinymce-react"
import { Controller } from "react-hook-form"
import conf from "../conf/conf"

export default function RTE({ name = "content", control, label, defaultValue = "", rules, error }) {
  return (
    <div className="w-full">
      {label && <span className="mb-1.5 inline-block text-sm font-bold text-ink">{label}</span>}
      <div className={`overflow-hidden rounded-xl border ${error ? "border-danger" : "border-line"}`}>
        <Controller
          name={name}
          control={control}
          rules={rules}
          render={({ field: { onChange, onBlur } }) => (
            <Editor
              apiKey={conf.tinymceApiKey}
              initialValue={defaultValue}
              init={{
                height: 480,
                menubar: false,
                branding: false,
                plugins: ["advlist", "autolink", "lists", "link", "image", "code", "table", "wordcount"],
                toolbar:
                  "undo redo | blocks | bold italic | bullist numlist blockquote | link image table | code removeformat",
                content_style: "body { font-family: 'DM Sans', Helvetica, Arial, sans-serif; font-size: 16px }",
              }}
              onEditorChange={onChange}
              onBlur={onBlur}
            />
          )}
        />
      </div>
      {error && (
        <p role="alert" className="mt-1.5 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  )
}
