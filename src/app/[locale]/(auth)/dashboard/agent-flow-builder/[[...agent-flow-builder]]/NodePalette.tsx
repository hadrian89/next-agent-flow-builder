const NODE_TYPES = [
  { type: "start", label: "Start" },
  { type: "agent", label: "Agent" },
  { type: "decision", label: "Decision" },
  { type: "tool", label: "Tool" },
  { type: "memory", label: "Memory" },
  { type: "editable", label: "Node" },
  { type: "end", label: "End" },
];

export default function NodePalette() {
  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData("application/reactflow", nodeType);
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    // <aside
    //   className="p-4 border-r w-48 space-y-2"
    //   style={{
    //     position: "absolute",
    //     zIndex: 999,
    //     border: "1px solid",
    //     marginTop: "75px",
    //     borderRadius: "5px",
    //     background: "#eae7e7d9",
    //   }}
    // >
    //   {NODE_TYPES.map((n) => (
    //     <div
    //       key={n.type}
    //       draggable
    //       onDragStart={(e) => onDragStart(e, n.type)}
    //       className="cursor-grab rounded border px-2 py-1 bg-white shadow"
    //     >
    //       {n.label}
    //     </div>
    //   ))}
    // </aside>
    <aside className="w-[240px] shrink-0 border-r bg-white p-3">
      <h3 className="text-xs font-semibold text-gray-500 mb-3 uppercase">
        Node Library
      </h3>

      <div className="space-y-2">
        {NODE_TYPES.map((n) => (
          <div
            key={n.type}
            draggable
            onDragStart={(e) => onDragStart(e, n.type)}
            className="w-full rounded-md border px-3 py-2 text-sm
                     bg-white hover:bg-gray-50
                     shadow-sm text-left"
          >
            {n.label}
          </div>
        ))}
      </div>
    </aside>
  );
}
