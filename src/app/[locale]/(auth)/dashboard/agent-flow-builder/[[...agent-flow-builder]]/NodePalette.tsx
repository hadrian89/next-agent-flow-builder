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
    <aside
      className="p-4 border-r w-48 space-y-2"
      style={{
        position: "absolute",
        zIndex: 999,
        border: "1px solid",
        marginTop: "24px",
        borderRadius: "5px",
        background: "#eae7e7d9",
      }}
    >
      {NODE_TYPES.map((n) => (
        <div
          key={n.type}
          draggable
          onDragStart={(e) => onDragStart(e, n.type)}
          className="cursor-grab rounded border px-2 py-1 bg-white shadow"
        >
          {n.label}
        </div>
      ))}
    </aside>
  );
}
