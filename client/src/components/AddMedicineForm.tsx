import { useState } from "react"
import { addMedicine } from "../api/inventory-api"

interface Props {
  refresh: () => void
}

const AddMedicineForm = ({ refresh }: Props) => {

  const [batchId, setBatchId] = useState("")
  const [name, setName] = useState("")
  const [expiryDate, setExpiryDate] = useState("")
  const [storageTemp, setStorageTemp] = useState<number>(0)

  const handleSubmit = async (e: React.FormEvent) => {

    e.preventDefault()

    await addMedicine({
      batchId,
      name,
      expiryDate,
      storageTemp
    })

    refresh()
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 shadow rounded mb-6"
    >

      <h2 className="text-xl font-semibold mb-4">
        Add Medicine
      </h2>

      <div className="grid grid-cols-4 gap-4">

        <input
          className="border p-2 rounded"
          placeholder="Batch ID"
          onChange={(e) => setBatchId(e.target.value)}
        />

        <input
          className="border p-2 rounded"
          placeholder="Name"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="date"
          className="border p-2 rounded"
          onChange={(e) => setExpiryDate(e.target.value)}
        />

        <input
          type="number"
          className="border p-2 rounded"
          placeholder="Temp °C"
          onChange={(e) => setStorageTemp(Number(e.target.value))}
        />

      </div>

      <button className="mt-4 bg-green-600 text-white px-4 py-2 rounded">
        Add Medicine
      </button>

    </form>
  )
}

export default AddMedicineForm