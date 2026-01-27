"use client";

import { ReactFlowProvider,useNodesState } from "@xyflow/react";
import { useState } from "react";
import NodePalette from "./NodePalette";
import AgentFlowCanvas from "./AgentFlowCanvas";
import NodeInspector from "./NodeInspector";

export default function AgentFlowBuilderPage() {
  const [selectedNode, setSelectedNode] = useState<any>(null);
  const [nodes, setNodes,onNodesChange] = useNodesState([]);
  const [edges, setEdges,onEdgesChange] = useNodesState([]);

  const updateNode = (nodeId: string, partialData: any) => {
  setNodes((nds) =>
    nds.map((n) =>
      n.id === nodeId
        ? {
            ...n,
            data: {
              ...n.data,
              ...partialData,
            },
          }
        : n
    )
  );
};

  return (
    <ReactFlowProvider>
      <div className="flex h-screen">
        <NodePalette />

        <div className="flex-1">
          <AgentFlowCanvas
            nodes={nodes}
            edges={edges}
            setNodes={setNodes}
            setEdges={setEdges}
            onSelectNode={setSelectedNode}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
          />
        </div>

        <NodeInspector
          node={selectedNode}
          onUpdate={updateNode}
        />
      </div>
    </ReactFlowProvider>
  );
}
