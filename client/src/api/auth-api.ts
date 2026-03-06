import type { LoginRequest, LoginResponse } from "../types/auth"

const API_URL = "http://localhost:3000/api"

export const loginUser = async (
  credentials: LoginRequest
): Promise<LoginResponse> => {

  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(credentials)
  })

  if (!response.ok) {
    throw new Error("Invalid credentials")
  }

  const data: LoginResponse = await response.json()

  return data
}