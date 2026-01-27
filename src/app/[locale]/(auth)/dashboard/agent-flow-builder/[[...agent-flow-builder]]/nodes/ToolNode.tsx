import { Handle, Position } from "@xyflow/react";

export function ToolNode({ data }: any) {
  return (
    <div className="relative px-4 py-2 rounded-md bg-purple-600 text-white shadow min-w-[140px]">
      🛠 {data.label ?? "Tool"}

      {/* Incoming (from Agent) */}
      <Handle
        id="in"
        type="target"
        position={Position.Left}
      />

      {/* Outgoing (back to Agent / Decision) */}
      <Handle
        id="out"
        type="source"
        position={Position.Right}
      />
    </div>
  );
}
