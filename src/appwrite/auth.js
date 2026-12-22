import conf from "../conf/conf.js"
import { Client, Account, ID } from "appwrite"

export class AuthService {
  client = new Client()
  account

  constructor() {
    this.client.setEndpoint(conf.appwriteUrl).setProject(conf.appwriteProjectId)
    this.account = new Account(this.client)
  }

  async createAccount({ email, password, name }) {
    await this.account.create(ID.unique(), email, password, name)
    return this.login({ email, password })
  }

  login({ email, password }) {
    return this.account.createEmailPasswordSession(email, password)
  }

  async getCurrentUser() {
    try {
      return await this.account.get()
    } catch (error) {
      // 401 just means nobody is logged in
      if (error?.code === 401) return null
      throw error
    }
  }

  logout() {
    return this.account.deleteSession("current")
  }
}

const authService = new AuthService()

export default authService
