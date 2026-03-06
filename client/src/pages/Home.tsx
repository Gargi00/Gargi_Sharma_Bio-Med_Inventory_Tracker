import { useEffect, useState } from "react"
import { fetchInventory } from "../api/inventory-api"
import type { Medicine } from "../types/medicine"
import InventoryTable from "../components/InventoryTable"

interface HomeProps {
  goToLogin: () => void
}

const Home = ({ goToLogin }: HomeProps) => {
  const [medicines, setMedicines] = useState<Medicine[]>([])

  useEffect(() => {
    const loadData = async () => {
      const data = await fetchInventory()
      setMedicines(data)
    }

    loadData()
  }, [])

  return (
    <div className="min-h-screen bg-gray-100 p-10 font-[Times_New_Roman]">

      {/* Header */}
      <div className="flex justify-between mb-8">

        <h1 className="text-3xl font-bold">
          Bio-Med Inventory Tracker
        </h1>

        <button
          onClick={goToLogin}
          className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700"
        >
          Login
        </button>

      </div>

      <InventoryTable medicines={medicines} />

    </div>
  )
}

export default Home