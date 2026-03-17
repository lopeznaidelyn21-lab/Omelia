import { AuthRepository } from "../domain/authRepository"

export const loginUser = async (
  repository: AuthRepository,
  username: string,
  password: string
) => {
  return repository.login(username, password)
}