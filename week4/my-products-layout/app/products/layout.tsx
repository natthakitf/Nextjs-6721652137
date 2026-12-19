export default function ProductsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <main className="products-layout">
      <h1>สินค้าทั้งหมด</h1>
      {children}
    </main>
  );
}
