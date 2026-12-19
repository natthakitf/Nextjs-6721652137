import Link from "next/link";

export default function Home() {
  return (
    <main className="simple-page">
      <h1>หน้าแรก</h1>
      <p>ยินดีต้อนรับสู่ร้านค้าของฉัน</p>
      <Link className="text-link" href="/products">ดูสินค้าทั้งหมด →</Link>
    </main>
  );
}
