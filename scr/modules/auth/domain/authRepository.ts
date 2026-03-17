import { AuthUser } from "./auth"

export interface AuthRepository {

  login(username: string, password: string): Promise<AuthUser | null>

}