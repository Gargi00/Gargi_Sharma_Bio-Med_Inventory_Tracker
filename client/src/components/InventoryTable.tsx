import type { Medicine } from "../types/medicine"

interface InventoryTableProps {
  medicines: Medicine[]
}

const InventoryTable = ({ medicines }: InventoryTableProps) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-6">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b">
            <th className="p-3">Batch ID</th>
            <th className="p-3">Name</th>
            <th className="p-3">Expiry Date</th>
            <th className="p-3">Storage Temp (°C)</th>
            <th className="p-3">Status</th>
          </tr>
        </thead>

        <tbody>
          {medicines.map((medicine) => {
            const highTemp = medicine.storageTemp > 25

            return (
              <tr
                key={medicine._id}
                className={`border-b ${
                  highTemp ? "bg-red-100" : "bg-white"
                }`}
              >
                <td className="p-3">{medicine.batchId}</td>

                <td className="p-3">{medicine.name}</td>

                <td className="p-3">
                  {new Date(medicine.expiryDate).toLocaleDateString()}
                </td>

                <td className="p-3">{medicine.storageTemp}</td>

                <td className="p-3">
                  {highTemp ? (
                    <span className="text-red-600 font-semibold">
                      High Temp Warning
                    </span>
                  ) : (
                    <span className="text-green-600">Safe</span>
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default InventoryTable