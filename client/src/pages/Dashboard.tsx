import { useEffect, useState } from "react"
import InventoryTable from "../components/InventoryTable"
import { fetchInventory } from "../api/inventory-api"
import type { Medicine } from "../types/medicine"

const Dashboard = () => {
  const [medicines, setMedicines] = useState<Medicine[]>([])
  const [loading, setLoading] = useState<boolean>(true)

  useEffect(() => {
    const loadInventory = async () => {
      try {
        const data = await fetchInventory()

        setMedicines(data)
      } catch (error) {
        console.error("Failed to load inventory")
      } finally {
        setLoading(false)
      }
    }

    loadInventory()
  }, [])

  return (
    <div className="min-h-screen bg-gray-100 p-10 font-[Times_New_Roman]">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">
          Bio-Med Inventory Dashboard
        </h1>

        {loading ? (
          <p className="text-gray-600">Loading inventory...</p>
        ) : (
          <InventoryTable medicines={medicines} />
        )}
      </div>
    </div>
  )
}

export default Dashboard