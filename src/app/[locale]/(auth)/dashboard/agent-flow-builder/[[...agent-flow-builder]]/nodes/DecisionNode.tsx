import { Handle, Position } from "@xyflow/react";

export function DecisionNode({ data }: any) {
  return (
    <div className="relative w-32 h-32 rotate-45 bg-yellow-400 text-white shadow flex items-center justify-center">
      {/* Label */}
      <div className="-rotate-45 text-center font-semibold pointer-events-none">
        {data.label ?? "Decision"}
      </div>

      {/* INCOMING (from Agent) */}
      <Handle
        id="in"
        type="target"
        position={Position.Left}
        style={{
          right: "100%",
          bottom: "0%",
          left: "0%",
          top: "100%",
          transform: "translateY(0%,50%)",
        }}
      />

      {/* YES */}
      <Handle
        id="yes"
        type="source"
        position={Position.Left}
        style={{
          right: "0px",
          top: "100%",
          left: "100%",
        }}
      />
      <div className="absolute -left-8 top-[18%] -rotate-45 text-xs font-semibold">
        YES
      </div>

      {/* NO */}
      <Handle
        id="no"
        type="source"
        position={Position.Right}
        style={{
          top: "0px",
          right: "100%",
          bottom: "100%",
        }}
      />
      <div className="absolute -right-8 bottom-[18%] -rotate-45 text-xs font-semibold">
        NO
      </div>
    </div>
  );
}
