import { products } from "../data/products";

const currency = new Intl.NumberFormat("th-TH", {
  style: "currency",
  currency: "THB",
  maximumFractionDigits: 0,
});

const totalValue = products.reduce(
  (total, product) => total + product.price * product.quantity,
  0,
);

export default function ProductsPage() {
  return (
    <main className="products-page">
      <div className="products-shell">
        <header className="page-heading">
          <p className="store-label">หน้าร้าน</p>
          <h1>สินค้าทั้งหมด</h1>
        </header>

        <section className="summary-grid" aria-label="สรุปรายการสินค้า">
          <article className="summary-card">
            <span className="summary-label">สินค้าทั้งหมด</span>
            <strong className="summary-value">
              {products.length.toLocaleString("th-TH")} รายการ
            </strong>
          </article>
          <article className="summary-card summary-card-total">
            <span className="summary-label">ยอดรวมสินค้าทั้งหมด</span>
            <strong className="summary-value">{currency.format(totalValue)}</strong>
          </article>
        </section>

        <section className="catalog" aria-labelledby="catalog-title">
          <div className="catalog-heading">
            <div>
              <h2 id="catalog-title">สินค้าทุกรายการ</h2>
              <p>ข้อมูลสินค้า {products.length.toLocaleString("th-TH")} รายการ</p>
            </div>
            <span className="catalog-badge">{products.length.toLocaleString("th-TH")} รายการ</span>
          </div>

          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th scope="col">#</th>
                  <th scope="col">ชื่อสินค้า</th>
                  <th scope="col">หมวดหมู่</th>
                  <th scope="col" className="number-cell">ราคาต่อชิ้น</th>
                  <th scope="col" className="number-cell">จำนวน</th>
                  <th scope="col" className="number-cell">ราคารวม</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id}>
                    <td className="product-id">{product.id.toLocaleString("th-TH")}</td>
                    <td className="product-name">{product.name}</td>
                    <td><span className="category-tag">{product.category}</span></td>
                    <td className="number-cell">{currency.format(product.price)}</td>
                    <td className="number-cell">{product.quantity.toLocaleString("th-TH")}</td>
                    <td className="number-cell row-total">
                      {currency.format(product.price * product.quantity)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
