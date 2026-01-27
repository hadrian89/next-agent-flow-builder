import { Handle, Position } from "@xyflow/react";

export function AgentNode({ data }: any) {
  return (
    <div className="px-4 py-2 rounded-lg bg-blue-600 text-white shadow">
      🤖 {data.label}
      <Handle type="source" position={Position.Right} />
      <Handle type="target" position={Position.Left} />
    </div>
  );
}
