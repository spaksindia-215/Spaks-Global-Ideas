import Link from 'next/link';
import { CATALOG, WA, PHONE_DISPLAY, PHONE_DIAL, ADDRESS, HOURS } from '@/data/catalog';

export default function Footer() {
  return (
    <footer className="site">
      <div className="wrap">
        <div className="cols">
          <div className="brand">
            <b>
              <span className="w1">Spaks</span> <span className="w2">Global</span> <span className="w3">Ideas</span>
            </b>
            <p style={{ marginTop: 12 }}>
              Cleaning-product concentrates, colours, perfumes and thickners at factory rates.
            </p>
            <p>GST-paid factory rates — no extra tax.</p>
          </div>
          <div>
            <h4>Product Ranges</h4>
            {CATALOG.map((c) => (
              <Link key={c.slug} href={`/products/${c.slug}`}>
                {c.title}
              </Link>
            ))}
          </div>
          <div>
            <h4>Company</h4>
            <Link href="/">Home</Link>
            <Link href="/products">All Products</Link>
            <Link href="/about">About Us</Link>
            <Link href="/contact">Contact &amp; Enquiry</Link>
          </div>
          <div>
            <h4>Contact</h4>
            <p>{ADDRESS}</p>
            <p>
              <a href={`tel:${PHONE_DIAL}`} style={{ display: 'inline' }}>
                {PHONE_DISPLAY}
              </a>
              <br />
              <a href={WA} target="_blank" rel="noopener noreferrer" style={{ display: 'inline' }}>
                WhatsApp: {PHONE_DISPLAY}
              </a>
            </p>
            <p>{HOURS}</p>
          </div>
        </div>
        <div className="bottom">
          <span>© {new Date().getFullYear()} Spaks Global Ideas. All rights reserved.</span>
          <span>Rates subject to change without notice.</span>
        </div>
      </div>
    </footer>
  );
}
