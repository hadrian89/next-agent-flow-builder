import { Handle, Position } from "@xyflow/react";

export function AgentNode({ data }: any) {
  return (
    <div className="rounded-lg bg-blue-600 text-white px-4 py-2 shadow">
      🤖 {data.label}

      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
