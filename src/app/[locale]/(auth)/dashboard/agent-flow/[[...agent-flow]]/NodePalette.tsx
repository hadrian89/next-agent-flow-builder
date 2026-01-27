import { NODE_DEFINITIONS } from "./registry/nodeRegistry";

export default function NodePalette() {
  const onDragStart = (e: React.DragEvent, type: string) => {
    e.dataTransfer.setData("application/reactflow", type);
    e.dataTransfer.effectAllowed = "move";
  };

  return (
    <aside className="w-48 border-r p-2 space-y-2">
      {Object.entries(NODE_DEFINITIONS).map(([type, def]) => (
        <div
          key={type}
          draggable
          onDragStart={(e) => onDragStart(e, type)}
          className="cursor-grab rounded bg-white shadow px-2 py-1"
        >
          {def.label}
        </div>
      ))}
    </aside>
  );
}
