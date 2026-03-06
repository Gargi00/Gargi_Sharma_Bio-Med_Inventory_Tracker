import type { Medicine } from "../types/medicine"

const API_URL = "http://localhost:3000/api"

export const fetchInventory = async (): Promise<Medicine[]> => {

  const response = await fetch(`${API_URL}/inventory`)

  if (!response.ok) {
    throw new Error("Failed to fetch inventory")
  }

  const data: Medicine[] = await response.json()

  return data
}

export const addMedicine = async (
  medicine: Omit<Medicine, "_id">
): Promise<void> => {

  const token = localStorage.getItem("token")

  await fetch(`${API_URL}/inventory`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(medicine)
  })
}