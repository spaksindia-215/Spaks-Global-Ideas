import Link from 'next/link';
import { CATALOG, WA, PHONE_DISPLAY, PHONE_DIAL, ADDRESS, HOURS } from '@/data/catalog';

export const metadata = {
  title: 'About',
  description:
    'About Spaks Global Ideas — Delhi-based supplier of cleaning-product concentrates and raw materials.',
};

export default function AboutPage() {
  const nItems = CATALOG.reduce((a, c) => a + c.items.length, 0);
  const stats = [
    [String(CATALOG.length), 'Product ranges'],
    [nItems + '+', 'Products'],
    ['1–50 KG', 'Pack sizes'],
    ['GST', 'Paid — no extra tax'],
  ];

  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <div className="crumbs">
            <Link href="/">Home</Link> / <span>About</span>
          </div>
          <h1>About Spaks Global Ideas</h1>
          <p>
            A Delhi-based manufacturer and supplier of cleaning-product concentrates and raw materials — colours,
            perfumes, thickners and Taski-type R-series.
          </p>
        </div>
      </div>
      <section>
        <div className="wrap">
          <div className="about-grid">
            <div className="card">
              <h2>Who we are</h2>
              <p>
                <b>Spaks Global Ideas</b> supplies cleaning-product concentrates and raw materials to cleaning-product
                makers, distributors, housekeeping companies and retailers. Our range covers everything from toilet,
                hand, kitchen, fabric, car, floor and room care to Taski-type R-series concentrates, cleaning colours,
                oil- and water-based perfumes and thickners.
              </p>
              <p>
                Every product is a concentrate with a clearly listed dilution ratio — so you can dilute, pack and sell
                finished cleaners at a healthy margin, or use them directly in housekeeping and industrial cleaning.
              </p>
              <h3>What we stand for</h3>
              <ul>
                <li>
                  <b>Factory-direct rates</b> — GST-paid pricing across all ranges, no hidden extras.
                </li>
                <li>
                  <b>Clear specifications</b> — packing, dilution and minimum order for every item.
                </li>
                <li>
                  <b>Complete range</b> — {CATALOG.length} categories and {nItems}+ products, from 1 KG packs to 50 KG
                  drums.
                </li>
                <li>
                  <b>Support</b> — call or WhatsApp during working hours ({HOURS}) for guidance on products, dilution
                  and bulk orders.
                </li>
              </ul>
              <h3>Our ranges</h3>
              <p>
                Toilet Care · Hand Care · Kitchen Care · Fabric Care · Car Care · Floor Care · Room Care · Taski-type
                R1–R9 · Colour Range · Perfume Oil Based · Perfume Water Based · White Phenyl Thickner &amp; Global
                Magic · Dish Wash Thickner.
              </p>
            </div>
            <div style={{ display: 'grid', gap: 14 }}>
              <div className="card">
                <h2 style={{ fontSize: 19 }}>At a glance</h2>
                <div style={{ display: 'grid', gap: 10, marginTop: 8 }}>
                  {stats.map(([k, v]) => (
                    <div className="stat" style={{ boxShadow: 'none' }} key={v}>
                      <b>{k}</b>
                      <span>{v}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="card">
                <h2 style={{ fontSize: 19 }}>Visit or call</h2>
                <p>{ADDRESS}</p>
                <p>
                  <a href={`tel:${PHONE_DIAL}`}>
                    <b>{PHONE_DISPLAY}</b>
                  </a>
                  <br />
                  <a href={WA} target="_blank" rel="noopener noreferrer">
                    WhatsApp us
                  </a>
                </p>
                <p>{HOURS}</p>
                <Link className="btn btn-blue" href="/contact">
                  Contact details →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
