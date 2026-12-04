import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'RutaFresca API · Next.js + TypeORM + Oracle',
  description:
    'Evaluación Unidad III - API REST sobre Oracle Autonomous Database (VPN + Wallet mTLS)',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body
        style={{
          margin: 0,
          backgroundColor: '#0e1014',
          color: '#e8eaed',
          fontFamily:
            'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
          lineHeight: 1.6,
        }}
      >
        {children}
      </body>
    </html>
  );
}
