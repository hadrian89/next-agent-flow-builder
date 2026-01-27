"use client";

import { ReactFlowProvider } from "@xyflow/react";
import AgentFlowCanvas from "./AgentFlowCanvas";
import NodePalette from "./NodePalette";
import FlowsTable from "./FlowsTable";
import { useParams } from "next/navigation";

export default function AgentFlowBuilderPage() {
  const urlParams = useParams() as Record<string, string | string[] | undefined>;
  const raw = urlParams["agent-flow-builder"];
  const flowId = Array.isArray(raw) ? raw[0] : raw;
  return (
    <ReactFlowProvider>
      {flowId ? (
        <div className="">
          {/* <NodePalette /> */}
          <AgentFlowCanvas />
        </div>
      ) : (
        <FlowsTable />
      )}
    </ReactFlowProvider>
  );
}
