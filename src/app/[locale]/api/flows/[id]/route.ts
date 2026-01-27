import { eq } from 'drizzle-orm';
import { NextResponse } from 'next/server';

import { db } from '@/libs/DB';
import { flowSchema } from '@/models/FlowSchema';

export const GET = async (
  _req: Request,
  ctx: { params: Promise<{ id: string }> }
) => {
  const { id } = await ctx.params;

  const rows = await db
    .select()
    .from(flowSchema)
    .where(eq(flowSchema.id, id))
    .limit(1);

  if (!rows.length) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  // nodes & edges are already objects
  return NextResponse.json(rows[0]);
};


export const DELETE = async (
  _req: Request,
  ctx: { params: Promise<{ id: string }> }
) => {
  const { id } = await ctx.params;

  await db.delete(flowSchema).where(eq(flowSchema.id, id));

  return NextResponse.json({ success: true });
};