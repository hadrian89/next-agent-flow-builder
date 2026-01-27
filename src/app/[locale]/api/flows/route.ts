import { sql, desc } from 'drizzle-orm';
import { NextResponse } from 'next/server';
import * as z from 'zod';

import { db } from '@/libs/DB';
import { logger } from '@/libs/Logger';
import { flowSchema } from '@/models/FlowSchema';
import { FlowValidation } from '@/validations/FlowValidation';

export const PUT = async (request: Request) => {
  const json = await request.json();
  const parse = FlowValidation.safeParse(json);

  if (!parse.success) {
    return NextResponse.json(
      z.treeifyError(parse.error),
      { status: 422 }
    );
  }

  const { id, name, nodes, edges,viewport } = parse.data;

  await db
    .insert(flowSchema)
    .values({
      id: String(id), // 👈 force string
      name,
      nodes,
      edges,
      viewport
    })
    .onConflictDoUpdate({
      target: flowSchema.id,
      set: {
        name,
        nodes,
        edges,
        viewport, // 👈 SAVE
        updatedAt: sql`now()`,
      },
    });

  logger.info(`Flow saved: ${id}`);

  return NextResponse.json({
    success: true,
    id,
  });
};


export const GET = async () => {
  const flows = await db
    .select({
      id: flowSchema.id,
      name: flowSchema.name,
      updatedAt: flowSchema.updatedAt,
    })
    .from(flowSchema)
    .orderBy(desc(flowSchema.updatedAt));

  return NextResponse.json(flows);
};