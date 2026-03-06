import { useEffect, useState } from "react"
import { fetchInventory } from "../api/inventory-api"
import InventoryTable from "../components/InventoryTable"
import AddMedicineForm from "../components/AddMedicineForm"
import type { Medicine } from "../types/medicine"

interface Props {
  onLogout: () => void
}

const AdminDashboard = ({ onLogout }: Props) => {

  const [medicines, setMedicines] = useState<Medicine[]>([])

  const loadInventory = async () => {
    const data = await fetchInventory()
    setMedicines(data)
  }

  useEffect(() => {
    loadInventory()
  }, [])

  const handleLogout = () => {

    localStorage.removeItem("token")

    onLogout()
  }

  return (
    <div className="min-h-screen bg-gray-100 p-10 font-[Times_New_Roman]">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold">
          Admin Dashboard
        </h1>

        <button
          onClick={handleLogout}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          Logout
        </button>

      </div>

      <AddMedicineForm refresh={loadInventory} />

      <InventoryTable medicines={medicines} />

    </div>
  )
}

export default AdminDashboard