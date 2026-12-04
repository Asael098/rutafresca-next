import { NextRequest, NextResponse } from 'next/server';
import { handleApiError } from '@/lib/http-error';
import { productorService } from '@/services/productor.service';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const productores = await productorService.findAll();
    return NextResponse.json(productores);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const created = await productorService.create(body);
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
