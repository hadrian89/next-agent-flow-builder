import { AgentNode } from "./nodes/AgentNode";
import { DecisionNode } from "./nodes/DecisionNode";
import { StartNode } from "./nodes/StartNode";
import { ToolNode } from "./nodes/ToolNode";
import { MemoryNode } from "./nodes/MemoryNode";
import { EditableNode } from "./nodes/EditableNode";
import { EndNode } from "./nodes/EndNode";

export const nodeTypes = {
  agent: AgentNode,
  decision: DecisionNode,
  start: StartNode,
  tool: ToolNode,
  memory: MemoryNode,
  editable: EditableNode,
  end: EndNode,
};
