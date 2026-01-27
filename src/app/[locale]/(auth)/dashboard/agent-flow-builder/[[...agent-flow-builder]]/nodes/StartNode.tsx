import { Handle, Position } from "@xyflow/react";

export function StartNode({ data }: any) {
  return (
    <div className="w-20 h-20 rounded-full bg-green-500 text-white flex items-center justify-center shadow">
      ▶ {data.label}
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
