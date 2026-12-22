import Link from 'next/link';
import CategorySearch from '@/components/CategorySearch';
import { CATALOG } from '@/data/catalog';

export const metadata = {
  title: 'Products & Price List',
  description:
    'Full product range and price list of Spaks Global Ideas — cleaning concentrates, colours, perfumes and thickners.',
};

export default function ProductsPage() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <div className="crumbs">
            <Link href="/">Home</Link> / <span>Products</span>
          </div>
          <h1>Products &amp; Price List</h1>
          <p>
            {CATALOG.length} ranges — toilet, hand, kitchen, fabric, car, floor and room care, Taski-type R-series,
            colours, perfumes, thickners and more. Open any range for full rates.
          </p>
        </div>
      </div>
      <section style={{ paddingTop: 34 }}>
        <div className="wrap">
          <CategorySearch />
          <p className="note" style={{ marginTop: 24 }}>
            All rates are GST paid — no extra tax. Minimum order as per pack size. Rates subject to change without
            notice.
          </p>
        </div>
      </section>
    </>
  );
}
