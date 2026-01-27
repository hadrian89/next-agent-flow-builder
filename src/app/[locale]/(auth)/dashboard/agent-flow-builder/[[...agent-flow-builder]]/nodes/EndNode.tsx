import { Handle, Position } from "@xyflow/react";

export function EndNode({ data }: any) {
  return (
    <div className="relative w-20 h-20 rounded-full bg-red-600 text-white flex items-center justify-center shadow font-semibold">
      ⛔ {data.label ?? "End"}

      {/* Incoming only */}
      <Handle
        type="target"
        position={Position.Left}
        id="in"
      />
    </div>
  );
}
