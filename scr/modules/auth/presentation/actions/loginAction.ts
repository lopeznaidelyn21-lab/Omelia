import { loginUser } from "../../application/loginUser"
import { AuthRepositoryImpl } from "../../infrastructure/authRepositoryImpl"

const repository = new AuthRepositoryImpl()

export const handleLogin = async (username: string, password: string) => {
  const user = await loginUser(repository, username, password)

  if (!user) {
    throw new Error("Usuario o contraseña incorrectos")
  }

  return user
}