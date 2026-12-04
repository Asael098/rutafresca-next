import { NextRequest, NextResponse } from 'next/server';
import { handleApiError, parseNumericId } from '@/lib/http-error';
import { rolService } from '@/services/rol.service';

export const dynamic = 'force-dynamic';

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const rol = await rolService.findById(parseNumericId(id));
    return NextResponse.json(rol);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PUT(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const updated = await rolService.update(parseNumericId(id), body);
    return NextResponse.json(updated);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  return PUT(request, context);
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const deleted = await rolService.remove(parseNumericId(id));
    return NextResponse.json(deleted);
  } catch (error) {
    return handleApiError(error);
  }
}
