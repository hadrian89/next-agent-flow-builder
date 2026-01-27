"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type FlowRow = {
  id: string;
  name: string;
  updatedAt: string;
};

export default function FlowsTable() {
  const [flows, setFlows] = useState<FlowRow[]>([]);
  const router = useRouter();

  useEffect(() => {
    fetch("/api/flows")
      .then((res) => res.json())
      .then(setFlows);
  }, []);

  const deleteFlow = async (id: string) => {
    if (!confirm("Delete this flow?")) return;

    await fetch(`/api/flows/${id}`, { method: "DELETE" });
    setFlows((prev) => prev.filter((f) => f.id !== id));
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold mb-4">Agents</h1>
      <button
        className="px-2 py-1 text-sm bg-green-600 text-white rounded"
        style={{ float: "right", marginBottom: "10px" }}
        onClick={() => {
          const newId = crypto.randomUUID();
          router.replace(`/dashboard/agent-flow-builder/flows/${newId}`);
        }}
      >
        Add New Agent
      </button>
      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Agent ID</th>
            <th className="p-2 border">Last Updated</th>
            <th className="p-2 border w-32">Actions</th>
          </tr>
        </thead>

        <tbody>
          {flows.map((flow) => (
            <tr key={flow.id} className="hover:bg-gray-50">
              <td className="p-2 border">{flow.name}</td>
              <td className="p-2 border text-xs text-gray-500">{flow.id}</td>
              <td className="p-2 border">
                {new Date(flow.updatedAt).toLocaleString()}
              </td>
              <td className="p-2 border space-x-2">
                <button
                  className="px-2 py-1 text-sm bg-blue-600 text-white rounded"
                  onClick={() =>
                    router.push(
                      `/dashboard/agent-flow-builder/flows/${flow.id}`,
                    )
                  }
                >
                  Edit
                </button>

                <button
                  className="px-2 py-1 text-sm bg-red-600 text-white rounded"
                  onClick={() => deleteFlow(flow.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {!flows.length && (
            <tr>
              <td colSpan={4} className="p-4 text-center text-gray-500">
                No flows created yet
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
