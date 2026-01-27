import { Handle, Position } from "@xyflow/react";

export function MemoryNode({ data }: any) {
  return (
    <div className="relative px-4 py-2 rounded-md bg-emerald-600 text-white shadow min-w-[160px]">
      🧠 {data.label ?? "Memory"}

      {/* Incoming */}
      <Handle
        id="in"
        type="target"
        position={Position.Left}
      />

      {/* Outgoing */}
      <Handle
        id="out"
        type="source"
        position={Position.Right}
      />
    </div>
  );
}
