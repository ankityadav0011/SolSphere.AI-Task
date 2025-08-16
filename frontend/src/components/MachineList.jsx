import React, { useEffect, useState } from "react";
import { fetchMachines } from "../api/machine";

const MachineList = ({ filters }) => {
  const [machines, setMachines] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      let allMachines = await fetchMachines();

      // Apply filters client-side for demo purposes
      if (filters?.encryptedOnly) {
        allMachines = allMachines.filter((m) => m.diskEncryption);
      }
      if (filters?.activeAntivirusOnly) {
        allMachines = allMachines.filter(
          (m) => m.antivirus?.status === "Active"
        );
      }

      setMachines(allMachines);
      setLoading(false);
    }
    fetchData();
  }, [filters]);

  if (loading) {
    return <div className="text-center text-gray-500">Loading data...</div>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-300 rounded-lg shadow-md">
        <thead className="bg-indigo-600 text-white">
          <tr>
            <th className="py-3 px-5 text-left text-sm uppercase font-semibold">
              Machine ID
            </th>
            <th className="py-3 px-5 text-left text-sm uppercase font-semibold">
              Disk Encryption
            </th>
            <th className="py-3 px-5 text-left text-sm uppercase font-semibold">
              OS Update
            </th>
            <th className="py-3 px-5 text-left text-sm uppercase font-semibold">
              Antivirus
            </th>
            <th className="py-3 px-5 text-left text-sm uppercase font-semibold">
              Sleep Settings
            </th>
            <th className="py-3 px-5 text-left text-sm uppercase font-semibold">
              Last Check-In
            </th>
          </tr>
        </thead>
        <tbody>
          {machines.length === 0 ? (
            <tr>
              <td colSpan="6" className="text-center py-6 text-gray-500">
                No machines found.
              </td>
            </tr>
          ) : (
            machines.map((m) => (
              <tr key={m.machineId} className="border-b hover:bg-green-50">
                <td className="py-3 px-5 text-green-600">{m.machineId}</td>
                <td className="py-3 px-5 text-green-600">
                  {m.diskEncryption ? "Yes" : "No"}
                </td>
                <td className="py-3 px-5 text-green-600">
                  {m.osUpdate?.status || "Unknown"}
                </td>
                <td className="py-3 px-5 text-green-600">
                  {m.antivirus?.status || "Unknown"}
                </td>
                <td className="py-3 px-5 text-green-600">
                  {m.sleepSettings
                    ? `${m.sleepSettings.sleepTimeoutOnBattery ?? "-"} / ${
                        m.sleepSettings.sleepTimeoutPluggedIn ?? "-"
                      } min (battery/plugged)`
                    : "Unknown"}
                </td>

                <td className="py-3 px-5 text-green-600">
                  {new Date(m.timestamp).toLocaleString()}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default MachineList;
