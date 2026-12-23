import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'Prácticas en Agrobanco · Explorador de vacantes',
  description: 'Encuentra las prácticas de Agrobanco publicadas en Bumeran Perú según tu carrera.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-PE">
      <body>{children}</body>
    </html>
  );
}
