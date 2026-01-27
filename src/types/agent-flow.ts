type Viewport = {
  x: number;
  y: number;
  zoom: number;
};

type FlowDefinition = {
  id: string;
  name: string;
  nodes: any[];
  edges: any[];
  viewport: Viewport;
  createdAt: string;
  updatedAt: string;
};
