import { Handle, Position } from "@xyflow/react";

export function DecisionNode({ data }: any) {
  return (
    <div
      className="w-32 h-32 bg-yellow-400 text-black flex items-center justify-center rotate-45 shadow"
    >
      <div className="-rotate-45 text-center">
        🔀 {data.label}
      </div>

      <Handle type="source" position={Position.Right} />
      <Handle type="target" position={Position.Left} />
    </div>
  );
}
