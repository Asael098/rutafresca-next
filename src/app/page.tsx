import React from 'react';
import { getDataSource } from '@/data-source';
import { productoService } from '@/services/producto.service';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  let dbConnected = false;
  let errorMsg: string | null = null;
  let conteos: Record<string, number> | null = null;
  let catalogo: Awaited<ReturnType<typeof productoService.findDetalleCompleto>> =
    [];

  try {
    const ds = await getDataSource();
    const res = await ds.query(`
      SELECT
        (SELECT COUNT(*) FROM ROL) AS ROLES,
        (SELECT COUNT(*) FROM USUARIO) AS USUARIOS,
        (SELECT COUNT(*) FROM TIPO_PRODUCTO) AS TIPOS_PRODUCTO,
        (SELECT COUNT(*) FROM PRODUCTOR) AS PRODUCTORES,
        (SELECT COUNT(*) FROM PRODUCTO) AS PRODUCTOS
      FROM DUAL
    `);
    conteos = res[0];
    catalogo = await productoService.findDetalleCompleto();
    dbConnected = true;
  } catch (err) {
    errorMsg = err instanceof Error ? err.message : 'Error conectando a Oracle';
  }

  return (
    <main style={{ maxWidth: 980, margin: '0 auto', padding: '48px 24px' }}>
      <header
        style={{
          borderBottom: '1px solid #262a34',
          paddingBottom: 24,
          marginBottom: 32,
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: 12,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: '#9aa4b2',
          }}
        >
          Bases de Datos en la Nube · Evaluación Unidad III
        </p>
        <h1 style={{ margin: '8px 0 8px', fontSize: 32, fontWeight: 600 }}>
          RutaFresca API · Next.js + TypeORM + Oracle
        </h1>
        <span
          style={{
            display: 'inline-block',
            padding: '4px 12px',
            borderRadius: 999,
            fontSize: 13,
            fontWeight: 500,
            backgroundColor: dbConnected ? '#122b1e' : '#331517',
            color: dbConnected ? '#6ee7b7' : '#fca5a5',
            border: `1px solid ${dbConnected ? '#1f4d36' : '#5e2327'}`,
          }}
        >
          {dbConnected
            ? 'Conexión activa a Oracle Autonomous Database (mTLS Wallet)'
            : 'Sin conexión a Oracle (revisa VPN y .env)'}
        </span>
      </header>

      {errorMsg && (
        <section
          style={{
            padding: 16,
            borderRadius: 8,
            backgroundColor: '#231416',
            border: '1px solid #5e2327',
            color: '#fecaca',
            marginBottom: 32,
          }}
        >
          <strong>Detalle del error:</strong> {errorMsg}
        </section>
      )}

      {conteos && (
        <section style={{ marginBottom: 40 }}>
          <h2 style={{ fontSize: 18, marginBottom: 16 }}>
            Conteo real de las 5 tablas en Oracle
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
              gap: 12,
            }}
          >
            {Object.entries(conteos).map(([tabla, total]) => (
              <div
                key={tabla}
                style={{
                  backgroundColor: '#161922',
                  border: '1px solid #262a34',
                  borderRadius: 8,
                  padding: 16,
                }}
              >
                <div style={{ fontSize: 12, color: '#9aa4b2' }}>{tabla}</div>
                <div style={{ fontSize: 28, fontWeight: 600, marginTop: 4 }}>
                  {String(total)}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {catalogo.length > 0 && (
        <section style={{ marginBottom: 40 }}>
          <h2 style={{ fontSize: 18, marginBottom: 16 }}>
            Vista previa real (INNER JOIN: PRODUCTO ⋈ PRODUCTOR ⋈ TIPO_PRODUCTO)
          </h2>
          <div style={{ overflowX: 'auto' }}>
            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                fontSize: 14,
                backgroundColor: '#161922',
                border: '1px solid #262a34',
              }}
            >
              <thead>
                <tr style={{ textAlign: 'left', borderBottom: '1px solid #262a34' }}>
                  <th style={{ padding: '10px 12px' }}>ID</th>
                  <th style={{ padding: '10px 12px' }}>Producto</th>
                  <th style={{ padding: '10px 12px' }}>Tipo</th>
                  <th style={{ padding: '10px 12px' }}>Productor</th>
                  <th style={{ padding: '10px 12px' }}>Precio</th>
                </tr>
              </thead>
              <tbody>
                {catalogo.map((item) => (
                  <tr
                    key={item.id}
                    style={{ borderBottom: '1px solid #222631' }}
                  >
                    <td style={{ padding: '10px 12px', color: '#9aa4b2' }}>
                      {item.id}
                    </td>
                    <td style={{ padding: '10px 12px', fontWeight: 500 }}>
                      {item.nombre}
                    </td>
                    <td style={{ padding: '10px 12px' }}>
                      {item.tipoProducto.nombre}
                    </td>
                    <td style={{ padding: '10px 12px' }}>
                      {item.productor.nombre}
                    </td>
                    <td style={{ padding: '10px 12px' }}>
                      ${item.precioUnitario.toFixed(2)} / {item.unidadMedida}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <section>
        <h2 style={{ fontSize: 18, marginBottom: 12 }}>Endpoints disponibles</h2>
        <ul style={{ paddingLeft: 20, color: '#cbd5e1', fontSize: 14 }}>
          <li><code>GET /api/health</code> — Ping y conteo de tablas</li>
          <li><code>CRUD /api/roles</code> y <code>/api/roles/[id]</code></li>
          <li><code>CRUD /api/usuarios</code> y <code>/api/usuarios/[id]</code></li>
          <li><code>CRUD /api/tipos-producto</code> y <code>/api/tipos-producto/[id]</code></li>
          <li><code>CRUD /api/productores</code> y <code>/api/productores/[id]</code></li>
          <li><code>CRUD /api/productos</code> y <code>/api/productos/[id]</code></li>
          <li><code>GET /api/usuarios/con-rol</code> (INNER JOIN #1)</li>
          <li><code>GET /api/productores/con-usuario</code> (INNER JOIN #2)</li>
          <li><code>GET /api/productos/con-tipo</code> (INNER JOIN #3)</li>
          <li><code>GET /api/productos/con-productor</code> (INNER JOIN #4)</li>
          <li><code>GET /api/productos/detalle-completo</code> (INNER JOIN #5)</li>
        </ul>
      </section>
    </main>
  );
}
