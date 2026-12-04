import { NextRequest, NextResponse } from 'next/server';
import { handleApiError } from '@/lib/http-error';
import { rolService } from '@/services/rol.service';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const roles = await rolService.findAll();
    return NextResponse.json(roles);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const created = await rolService.create(body);
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
