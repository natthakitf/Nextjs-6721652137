import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "ร้านค้าของฉัน",
  description: "ดูรายการสินค้า ราคา และสถานะสินค้า",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="th">
      <body>
        <div className="site">
          <header className="site-header">
            <Link href="/" className="brand">
              ร้านค้าของฉัน
            </Link>
            <nav className="navigation" aria-label="เมนูหลัก">
              <Link href="/">หน้าแรก</Link>
              <Link href="/products">สินค้า</Link>
              <Link href="/about">เกี่ยวกับ</Link>
              <Link href="/contact">ติดต่อ</Link>
            </nav>
          </header>
          {children}
          <footer className="footer">© 2026 ร้านค้าของฉัน</footer>
        </div>
      </body>
    </html>
  );
}
