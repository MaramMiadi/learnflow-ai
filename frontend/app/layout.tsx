import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'LearnFlow AI',
  description: 'AI-powered online learning platform',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
