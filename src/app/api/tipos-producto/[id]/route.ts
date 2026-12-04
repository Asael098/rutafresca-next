import { NextRequest, NextResponse } from 'next/server';
import { handleApiError, parseNumericId } from '@/lib/http-error';
import { tipoProductoService } from '@/services/tipo-producto.service';

export const dynamic = 'force-dynamic';

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const tipo = await tipoProductoService.findById(parseNumericId(id));
    return NextResponse.json(tipo);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PUT(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const updated = await tipoProductoService.update(parseNumericId(id), body);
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
    const deleted = await tipoProductoService.remove(parseNumericId(id));
    return NextResponse.json(deleted);
  } catch (error) {
    return handleApiError(error);
  }
}
