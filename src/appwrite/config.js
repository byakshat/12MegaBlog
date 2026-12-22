import conf from "../conf/conf.js"
import { Client, ID, Databases, Storage, Query, Permission, Role } from "appwrite"

// Drafts are readable only by their author. Only the author can change or delete a post.
function postPermissions(userId, status) {
  return [
    Permission.read(status === "active" ? Role.any() : Role.user(userId)),
    Permission.update(Role.user(userId)),
    Permission.delete(Role.user(userId)),
  ]
}

export class Service {
  client = new Client()
  databases
  bucket

  constructor() {
    this.client.setEndpoint(conf.appwriteUrl).setProject(conf.appwriteProjectId)
    this.databases = new Databases(this.client)
    this.bucket = new Storage(this.client)
  }

  createPost(id, { title, content, featuredImage, status, userId }) {
    return this.databases.createDocument(
      conf.appwriteDatabaseId,
      conf.appwriteCollectionId,
      id,
      { title, content, featuredImage, status, userId },
      postPermissions(userId, status)
    )
  }

  updatePost(id, { title, content, featuredImage, status, userId }) {
    return this.databases.updateDocument(
      conf.appwriteDatabaseId,
      conf.appwriteCollectionId,
      id,
      { title, content, featuredImage, status },
      postPermissions(userId, status)
    )
  }

  deletePost(id) {
    return this.databases.deleteDocument(conf.appwriteDatabaseId, conf.appwriteCollectionId, id)
  }

  async getPost(id) {
    try {
      return await this.databases.getDocument(conf.appwriteDatabaseId, conf.appwriteCollectionId, id)
    } catch (error) {
      if (error?.code === 404 || error?.code === 401) return null
      throw error
    }
  }

  async listPosts() {
    const result = await this.databases.listDocuments(
      conf.appwriteDatabaseId,
      conf.appwriteCollectionId,
      [Query.orderDesc("$createdAt"), Query.limit(100)]
    )
    return result.documents
  }

  uploadFile(file, userId) {
    return this.bucket.createFile(conf.appwriteBucketId, ID.unique(), file, [
      Permission.read(Role.any()),
      Permission.update(Role.user(userId)),
      Permission.delete(Role.user(userId)),
    ])
  }

  async deleteFile(fileId) {
    if (!fileId) return
    try {
      await this.bucket.deleteFile(conf.appwriteBucketId, fileId)
    } catch (error) {
      // a leftover image should not block the post action that already succeeded
      console.warn("could not delete image", fileId, error)
    }
  }

  getFileUrl(fileId) {
    return this.bucket.getFileView(conf.appwriteBucketId, fileId)
  }
}

const service = new Service()
export default service
