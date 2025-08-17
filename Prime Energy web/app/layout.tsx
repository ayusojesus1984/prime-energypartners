import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'Prime Energy Partners | Marketplace de PPA (Power Purchase Agreement)',
  description: 'Cierra tu PPA (Power Purchase Agreement) online con firma eIDAS (Electronic IDentification, Authentication and trust Services) y wizard guiado.',
  metadataBase: new URL('https://www.prime-energypartners.com'),
  alternates: { canonical: '/' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <header className="header">
          <div className="container header-inner">
            <div className="brand">
              <img src="/logo.svg" alt="Prime Energy" width={42} height={36} />
              <span>Prime Energy Partners</span>
            </div>
            <nav className="nav">
              <Link href="/">Home</Link>
              <Link href="/como-funciona">Cómo funciona</Link>
              <Link href="/marketplace">Marketplace</Link>
              <Link className="btn" href="/acceder">Acceder</Link>
            </nav>
          </div>
        </header>
        <main className="container">{children}</main>
        <footer className="footer">
          <div className="container">
            © Prime Energy Partners · jesus.ayuso@prime-energypartners.com
          </div>
        </footer>
      </body>
    </html>
  );
}
