import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import { ClientLayout } from '@/components/client-layout';

export const metadata: Metadata = {
  title: 'BetelSec | PSA Engine',
  description: 'High-fidelity cybersecurity platform pioneering formally-verified, quantum-safe security for critical infrastructure through the CRONOS PSA Engine.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn('antialiased font-sans')}>
        <ClientLayout>{children}</ClientLayout>
        <Toaster />
      </body>
    </html>
  );
}
