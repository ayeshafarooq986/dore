import React, { ReactNode } from 'react';
import Link from 'next/link';
import './globals.css';

type Props = { children: ReactNode };

const Layout = ({ children }: Props) => {
  return (
    <html lang="en">
      <body className="bg-red-600 text-white min-h-screen">
        <header className="bg-red-700 p-4">
          <nav className="flex gap-6 justify-center">
            <Link href="/">Home</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </header>
        <main className="p-6">{children}</main>
        <footer className="bg-red-700 p-4 text-center">
          © 2025 Pizza Website
        </footer>
      </body>
    </html>
  );
};

export default Layout;
