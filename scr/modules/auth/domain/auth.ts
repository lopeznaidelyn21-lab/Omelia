export interface AuthUser {
  username: string
  password: string
  role: "admin" | "client"
}