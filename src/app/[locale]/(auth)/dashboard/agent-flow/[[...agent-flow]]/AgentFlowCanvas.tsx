"use client";

import  {
  ReactFlow,
  addEdge,
  useReactFlow,
} from "@xyflow/react";
import { useCallback } from "react";
import { nodeTypes } from "./nodeTypes";
import { edgeTypes } from "./edgeTypes";

let id = 1;
const getId = () => `n${id++}`;

export default function AgentFlowCanvas({
  nodes,
  edges,
  setNodes,
  setEdges,
  onSelectNode,
  onNodesChange,
  onEdgesChange,
}: any) {
  const { screenToFlowPosition } = useReactFlow();

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const type = e.dataTransfer.getData("application/reactflow");
    const position = screenToFlowPosition({ x: e.clientX, y: e.clientY });

    setNodes((nds) =>
  nds.concat({
    id: getId(),
    type, // 👈 REQUIRED
    position,
    data: {
      label: type.toUpperCase(),
      config: {},
    },
  })
);

  };

  const onConnect = useCallback(
    (params: any) => setEdges((eds) => addEdge(params, eds)),
    []
  );

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      nodeTypes={nodeTypes}
      edgeTypes={edgeTypes}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      onConnect={onConnect}
      onDragOver={onDragOver}
      onDrop={onDrop}
      onNodeClick={(_, node) => onSelectNode(node)}
      fitView
    />
  );
}
