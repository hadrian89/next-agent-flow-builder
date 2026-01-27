export function downloadYaml(yamlText: string, fileName = "agent-flow.yaml") {
  const blob = new Blob([yamlText], { type: "text/yaml;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;

  document.body.appendChild(link);
  link.click();

  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
