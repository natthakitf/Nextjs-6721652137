import { products } from "../data/products";
import Link from "next/link";
import { Suspense } from "react";

type ProductsProps = {
  searchParams: Promise<{ page?: string | string[] }>;
};

export default function Products(props: ProductsProps) {
  return (
    <Suspense fallback={<p>กำลังโหลดสินค้า...</p>}>
      <ProductList {...props} />
    </Suspense>
  );
}

async function ProductList({
  searchParams,
}: ProductsProps) {
  const { page } = await searchParams;
  const pageSize = 6;
  const pageCount = Math.ceil(products.length / pageSize);
  const pageNumber = typeof page === "string" ? Number(page) : 1;
  const currentPage = Number.isInteger(pageNumber) && pageNumber >= 1
    ? Math.min(pageNumber, pageCount)
    : 1;
  const start = (currentPage - 1) * pageSize;
  const shownProducts = products.slice(start, start + pageSize);

  return (
    <>
      <div className="product-intro">
        <p>เลือกซื้อสินค้าจากร้านของเรา ทั้งหมด {products.length} รายการ</p>
        <span>แสดง {start + 1}–{start + shownProducts.length} รายการ</span>
      </div>
      <div className="product-grid">
        {shownProducts.map((product) => {
          let status;
          if (product.quantity >= 5) {
            status = "มีสินค้าเพียงพอ";
          } else if (product.quantity >= 3) {
            status = "เหลือน้อย";
          } else {
            status = "ใกล้หมด";
          }

          const statusClass = product.quantity >= 5
            ? "status-good"
            : product.quantity >= 3
              ? "status-low"
              : "status-near";

          return (
            <article className="product-card" key={product.id}>
              <div className="badges">
                <span className="category">{product.category}</span>
                {product.price > 1000 && <span className="premium">สินค้าราคาสูง</span>}
              </div>
              <h2>{product.name}</h2>
              <p className="price">{product.price.toLocaleString("th-TH")} <span>บาท</span></p>
              <div className="stock">
                <span>คงเหลือ <strong>{product.quantity}</strong> ชิ้น</span>
                <span className={`status ${statusClass}`}>{status}</span>
              </div>
            </article>
          );
        })}
      </div>
      <div className="pagination">
        {currentPage > 1 && <Link href={`/products?page=${currentPage - 1}`}>← ก่อนหน้า</Link>}
        <span>หน้า {currentPage} / {pageCount}</span>
        {currentPage < pageCount && <Link href={`/products?page=${currentPage + 1}`}>ถัดไป →</Link>}
      </div>
    </>
  );
}
