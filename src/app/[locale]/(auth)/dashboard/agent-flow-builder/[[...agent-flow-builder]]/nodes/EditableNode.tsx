import { Handle, Position } from "@xyflow/react";
import { useState } from "react";

export function EditableNode({ id, data }: any) {
  const [editing, setEditing] = useState(false);
  const [label, setLabel] = useState(data.label ?? "Node");

  const onBlur = () => {
    setEditing(false);
    data.onChange?.(id, { label });
  };

  return (
    <div className="relative px-4 py-2 rounded-md bg-slate-600 text-white shadow min-w-[120px]">
      {/* Label */}
      {editing ? (
        <input
          autoFocus
          className="w-full text-white text-sm px-1 rounded"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          onBlur={onBlur}
          onKeyDown={(e) => e.key === "Enter" && onBlur()}
        />
      ) : (
        <div
          className="cursor-text font-medium"
          onDoubleClick={() => setEditing(true)}
        >
          {label}
        </div>
      )}

      {/* Handles */}
      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
