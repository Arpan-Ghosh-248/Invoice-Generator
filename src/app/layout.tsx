import '@/styles/globals.css';
import type { Metadata } from 'next';
import { Navbar } from '@/components/layout/Navbar';

export const metadata: Metadata = {
  title: 'InvoiceGen | Premium Micro-SaaS Invoice Generator',
  description: 'Create professional Indian GST invoices instantly with our high-fidelity generator.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
