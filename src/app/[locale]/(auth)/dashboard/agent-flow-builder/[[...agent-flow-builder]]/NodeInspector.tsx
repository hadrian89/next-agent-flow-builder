export default function NodeInspector({ node, onUpdate }: any) {
  if (!node) {
    return <aside className="w-64 p-2">Select a node</aside>;
  }

  return (
    <aside className="w-64 border-l p-2 space-y-2">
      <h3 className="font-bold">{node.data.label}</h3>

      <input
        className="border p-1 w-full"
        value={node.data.config?.prompt || ""}
        onChange={(e) =>
          onUpdate(node.id, {
            config: {
              ...node.data.config,
              prompt: e.target.value,
            },
          })
        }
      />
    </aside>
  );
}
