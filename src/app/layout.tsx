import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import { ClientLayoutWrapper } from '@/components/layout/client-layout-wrapper';

export const metadata = {
  title: 'Project Ouroboros | Post-Quantum Security',
  description: 'The Blueprint for Cryptographic Infallibility.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body
        className={cn(
          'min-h-screen bg-background font-sans antialiased selection:bg-primary/20 text-foreground overflow-x-hidden',
          "custom-cursor-disabled"
        )}
      >
        <ClientLayoutWrapper>
          {children}
        </ClientLayoutWrapper>
        <Toaster />
      </body>
    </html>
  );
}
