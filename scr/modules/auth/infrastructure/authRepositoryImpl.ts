import { AuthUser } from "../domain/auth"
import { AuthRepository } from "../domain/authRepository"

export class AuthRepositoryImpl implements AuthRepository {

  private users: AuthUser[] = [
    { username: "admin", password: "1234", role: "admin" },
    { username: "cliente", password: "1234", role: "client" }
  ]

  async login(username: string, password: string): Promise<AuthUser | null> {

    const user = this.users.find(
      u => u.username === username && u.password === password
    )

    return user || null
  }

}