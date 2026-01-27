import * as z from 'zod';

export const FlowValidation = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  nodes: z.array(z.any()),
  edges: z.array(z.any()),
  viewport: z.object({
    x: z.number(),
    y: z.number(),
    zoom: z.number(),
  }),
});
