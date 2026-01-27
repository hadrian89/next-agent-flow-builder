"use client";

import { ReactFlowProvider } from "@xyflow/react";
import AgentFlowCanvas from "./AgentFlowCanvas";
import NodePalette from "./NodePalette";

export default function AgentFlowBuilderPage() {
  return (
    <ReactFlowProvider>
      <div className="flex h-screen">
        <NodePalette />
        <AgentFlowCanvas />
      </div>
    </ReactFlowProvider>
  );
}
