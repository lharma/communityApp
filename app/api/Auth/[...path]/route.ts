import { auth } from '@/lib/auth/server';

import { NextRequest } from 'next/server';

const handler = auth.handler();

export async function GET(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  return handler.GET(request, { params: context.params as any });
}

export async function POST(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  return handler.POST(request, { params: context.params as any });
}
