const env = import.meta.env

const conf = {
  appwriteUrl: env.VITE_APPWRITE_URL,
  appwriteProjectId: env.VITE_APPWRITE_PROJECT_ID,
  appwriteDatabaseId: env.VITE_APPWRITE_DATABASE_ID,
  appwriteCollectionId: env.VITE_APPWRITE_COLLECTION_ID,
  appwriteBucketId: env.VITE_APPWRITE_BUCKET_ID,
  tinymceApiKey: env.VITE_TINYMCE_API_KEY || "8r3a3t7n5znkvq5573hovrzevblbdbrjfvtr40m16j0yrzgp",
}

export const missingConfig = Object.entries(conf)
  .filter(([, value]) => !value)
  .map(([key]) => key)

export default conf
