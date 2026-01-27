import React, { useCallback, useRef, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Background,
  Controls,
  ReactFlow,
  useNodesState,
  useEdgesState,
  addEdge,
  useReactFlow,
  ReactFlowProvider,
  MiniMap,
} from "@xyflow/react";

import NodePalette from "./NodePalette";
import "@xyflow/react/dist/style.css";
import { nodeTypes } from "./nodeTypes";
import { compileFlowToYaml } from "./compileToYaml";
import { downloadYaml } from "./downloadYaml";

const initialNodes = [
  {
    id: "start",
    type: "start",
    position: { x: 0, y: 0 },
    data: { label: "Start" },
  },
];

let id = 1;
const getId = () => `${id++}`;

function FlowCanvas() {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { screenToFlowPosition, getViewport, setViewport } = useReactFlow();
  const params = useParams() as Record<string, string | string[]>;
  const flowId = Array.isArray(params["agent-flow-builder"])
    ? params["agent-flow-builder"][1]
    : params["agent-flow-builder"];

  const [flowName, setFlowName] = React.useState<string>("Untitled Flow");

  const isNewFlow = !flowId;
  const [isLoaded, setIsLoaded] = React.useState<boolean>(!!flowId);

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  // const isFlowReady = nodes.length > 0 && edges !== undefined;

  const onConnect = useCallback(
    (params: any) => setEdges((eds) => addEdge(params, eds)),
    [],
  );

  const createEditableNode = useCallback(
    (position: { x: number; y: number }, sourceNodeId?: string) => {
      const nodeId = getId();

      const newNode = {
        id: nodeId,
        type: "editable",
        position,
        data: { label: "Editable" },
      };

      setNodes((nds) => nds.concat(newNode));

      if (sourceNodeId) {
        setEdges((eds) =>
          eds.concat({
            id: `e-${sourceNodeId}-${nodeId}`,
            source: sourceNodeId,
            target: nodeId,
          }),
        );
      }
    },
    [setNodes, setEdges],
  );

  const onConnectEnd = useCallback(
    (event: MouseEvent | TouchEvent, state: any) => {
      if (!state.isValid && state.fromNode) {
        const { clientX, clientY } =
          "changedTouches" in event ? event.changedTouches[0] : event;

        createEditableNode(
          screenToFlowPosition({ x: clientX, y: clientY }),
          state.fromNode.id,
        );
      }
    },
    [screenToFlowPosition, createEditableNode],
  );

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      const type = event.dataTransfer.getData("application/reactflow");
      if (!type) return;

      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      setNodes((nds) =>
        nds.concat({
          id: getId(),
          type,
          position,
          data: { label: type.toUpperCase() },
        }),
      );
    },
    [screenToFlowPosition],
  );

  const isValidConnection = (conn: any) => {
    if (conn.source?.type === "end") return false;
    return true;
  };

  useEffect(() => {
    if (!flowId) {
      setIsLoaded(true); // 🟢 new flow ready immediately
      return;
    }

    fetch(`/api/flows/${flowId}`)
      .then(async (res) => {
        if (!res.ok) return null;
        return res.json();
      })
      .then((flow) => {
        if (!flow) return;

        setFlowName(flow.name ?? "Untitled Flow");
        setNodes(flow.nodes ?? initialNodes);
        setEdges(flow.edges ?? []);
        setIsLoaded(true);

        if (flow.viewport) {
          setViewport(flow.viewport, { duration: 0 });
        }
      });
  }, [flowId, setViewport]);

  const saveFlow = async () => {
    const viewport = getViewport();

    const payload = {
      name: flowName || "Untitled Flow",
      nodes,
      edges,
      viewport,
    };

    // 🟢 CREATE NEW FLOW
    if (!flowId) {
      const res = await fetch("/api/flows", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        console.error("Create flow failed");
        return;
      }

      const created = await res.json();

      // 🔁 redirect to edit mode
      router.replace(`/dashboard/agent-flow-builder/flows/${created.id}`);

      return;
    }

    // 🟢 UPDATE EXISTING FLOW
    await fetch("/api/flows", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: flowId,
        ...payload,
      }),
    });
  };

  const saveTimeout = useRef<NodeJS.Timeout | null>(null);

  const onMoveEnd = useCallback(() => {
    if (!isLoaded) return;

    if (saveTimeout.current) clearTimeout(saveTimeout.current);

    saveTimeout.current = setTimeout(() => {
      saveFlow();
    }, 800);
  }, [saveFlow, isLoaded]);

  const downloadYamls = () => {
    const yaml = compileFlowToYaml(nodes, edges);
    downloadYaml(yaml);
  };

  return (
    <div className="container full-width flex-col">
      {/* HEADER */}
      {/* <header
        className="flex items-center gap-4 px-6 py-3 border-b bg-white"
        style={{ paddingLeft: 0, paddingRight: 0 }}
      >
        <h1 className="text-lg font-semibold flex-1">Agent AI Designer</h1>

        <input
          className="border px-2 py-1 rounded w-64"
          placeholder="Flow name"
          value={flowName ?? ""}
          onChange={(e) => setFlowName(e.target.value)}
        />

        <button
          className="px-3 py-1 bg-green-600 text-white rounded"
          onClick={saveFlow}
        >
          Save Agent Flow
        </button>
        <button
          className="px-3 py-1 bg-blue-600 text-white rounded"
          onClick={downloadYaml}
        >
          Download YAML
        </button>
      </header> */}
      <header className="flex items-center gap-4 px-6 py-3 border-b bg-white">
        <h1 className="text-lg font-semibold flex-1">Agent AI Designer</h1>

        <input
          className="border px-2 py-1 rounded w-64 text-sm"
          placeholder="Flow name"
          value={flowName}
          onChange={(e) => setFlowName(e.target.value)}
        />

        <button className="px-3 py-1.5 bg-green-600 text-white rounded text-sm" onClick={saveFlow}>
          Save
        </button>

        <button className="px-3 py-1.5 bg-blue-600 text-white rounded text-sm" onClick={downloadYamls}>
          Export YAML
        </button>
      </header>

      <div className="flex flex-1 overflow-hidden" style={{ height: "90vh" }}>
        <NodePalette />
        <main className="flex-1 relative bg-slate-50" ref={reactFlowWrapper}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onConnectEnd={onConnectEnd}
            nodeTypes={nodeTypes}
            onDrop={onDrop}
            onDragOver={(e) => e.preventDefault()}
            isValidConnection={isValidConnection}
            onMoveEnd={onMoveEnd}
            fitView={!isLoaded}
            defaultEdgeOptions={{
              animated: false,
              style: {
                stroke: "#94a3b8",
                strokeWidth: 2,
              },
            }}
            connectionLineStyle={{
              stroke: "#3b82f6",
              strokeWidth: 2,
            }}
          >
            <Background />
            <Controls
              position="bottom-left"
              className="bg-white shadow rounded"
            />
          </ReactFlow>

          <MiniMap
            nodeColor={(n) =>
              n.type === "start"
                ? "#22c55e"
                : n.type === "end"
                  ? "#ef4444"
                  : "#64748b"
            }
          />
        </main>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <ReactFlowProvider>
      <FlowCanvas />
    </ReactFlowProvider>
  );
}
