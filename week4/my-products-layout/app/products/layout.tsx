export default function ProductsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <main className="products-layout">
      <p className="eyebrow">รายการสินค้า</p>
      <h1>สินค้าทั้งหมด</h1>
      {children}
    </main>
  );
}
