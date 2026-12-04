import { NextResponse } from 'next/server';
import { getDataSource } from '@/data-source';
import { handleApiError } from '@/lib/http-error';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const ds = await getDataSource();
    const ping = await ds.query(
      'SELECT 1 AS OK, SYSTIMESTAMP AS FECHA_SERVIDOR FROM DUAL',
    );
    const conteos = await ds.query(`
      SELECT
        (SELECT COUNT(*) FROM ROL) AS ROLES,
        (SELECT COUNT(*) FROM USUARIO) AS USUARIOS,
        (SELECT COUNT(*) FROM TIPO_PRODUCTO) AS TIPOS_PRODUCTO,
        (SELECT COUNT(*) FROM PRODUCTOR) AS PRODUCTORES,
        (SELECT COUNT(*) FROM PRODUCTO) AS PRODUCTOS
      FROM DUAL
    `);

    return NextResponse.json({
      status: 'ok',
      database: 'Oracle Autonomous Database (Next.js + TypeORM thin + mTLS Wallet)',
      oraclePing: ping[0],
      registros: conteos[0],
    });
  } catch (error) {
    return handleApiError(error);
  }
}
