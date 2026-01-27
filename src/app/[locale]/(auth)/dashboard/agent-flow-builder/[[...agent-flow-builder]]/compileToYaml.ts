import yaml from "js-yaml";

export function compileFlowToYaml(nodes: any[], edges: any[]) {
  const startNode = nodes.find((n) => n.type === "start");

  const payload = {
    version: 1,
    start: startNode?.id ?? null,
    nodes: nodes.map((n) => ({
      id: n.id,
      type: n.type,
      label: n.data?.label,
      config: n.data?.config ?? {},
    })),
    edges: edges.map((e) => ({
      from: e.source,
      to: e.target,
      condition: e.label ?? e.sourceHandle ?? null,
    })),
  };

  return yaml.dump(payload, {
    noRefs: true,
    lineWidth: -1,
  });
}
