export const NODE_DEFINITIONS = {
  start: {
    label: "Start",
    inputs: [],
    outputs: ["next"],
  },
  agent: {
    label: "Agent",
    inputs: ["context"],
    outputs: ["response"],
  },
  decision: {
    label: "Decision",
    inputs: ["context"],
    outputs: ["true", "false"],
  },
};
