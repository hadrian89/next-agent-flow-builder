import { BaseEdge, EdgeLabelRenderer } from "@xyflow/react";

export function ConditionalEdge({ id, sourceX, sourceY, targetX, targetY, label }: any) {
  return (
    <>
      <BaseEdge
        id={id}
        path={`M${sourceX},${sourceY} L${targetX},${targetY}`}
      />
      <EdgeLabelRenderer>
        <div className="text-xs bg-white px-1 border rounded">
          {label}
        </div>
      </EdgeLabelRenderer>
    </>
  );
}
export const edgeTypes = {
  conditional: ConditionalEdge,
};