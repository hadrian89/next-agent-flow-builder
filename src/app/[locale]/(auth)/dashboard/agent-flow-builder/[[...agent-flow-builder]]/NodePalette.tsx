const NODE_TYPES = [
  { type: "start", label: "Start" },
  { type: "agent", label: "Agent" },
  { type: "decision", label: "Decision" },
];

export default function NodePalette() {
  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData("application/reactflow", nodeType);
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <aside className="p-4 border-r w-48 space-y-2">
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
