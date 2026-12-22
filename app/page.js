import Link from 'next/link';
import { Check, IndianRupee, FlaskConical, Palette, Layers } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { CATALOG, WA, PHONE_DISPLAY, PHONE_DIAL, HOURS } from '@/data/catalog';

export const metadata = {
  title: { absolute: 'Spaks Global Ideas — Cleaning Products & Raw Materials at Factory Rates' },
  description:
    'Spaks Global Ideas, Delhi — cleaning product concentrates, colours, perfumes and thickners at GST-paid factory rates.',
};

export default function HomePage() {
  const nItems = CATALOG.reduce((a, c) => a + c.items.length, 0);

  return (
    <>
      <div className="hero">
        <div className="wrap">
          <div>
            <span className="kicker">Cleaning Products · Raw Materials · Concentrates</span>
            <h1>
              Cleaning product concentrates at <em>factory rates</em>.
            </h1>
            <p className="lead">
              Spaks Global Ideas manufactures and supplies toilet, hand, kitchen, fabric, car, floor and room care
              concentrates — plus Taski-type R-series, colours, perfumes and thickners. Dilute and pack, or resell —
              the choice is yours.
            </p>
            <div className="cta">
              <a className="btn btn-wa" href={WA} target="_blank" rel="noopener noreferrer">
                WhatsApp Enquiry
              </a>
              <Link className="btn btn-ghost" href="/products">
                View Price List →
              </Link>
            </div>
          </div>
          <div className="hero-card">
            <h3>Why buy from us</h3>
            <ul>
              <li>
                <span className="tick">
                  <Check className="ic" size={17} strokeWidth={3} />
                </span>
                <span>
                  <b>Factory-direct rates</b> — GST paid, clearly listed
                </span>
              </li>
              <li>
                <span className="tick">
                  <Check className="ic" size={17} strokeWidth={3} />
                </span>
                <span>
                  <b>Concentrates</b> with clear dilution ratios
                </span>
              </li>
              <li>
                <span className="tick">
                  <Check className="ic" size={17} strokeWidth={3} />
                </span>
                <span>
                  <b>Bulk packs</b> — 1 KG to 50 KG
                </span>
              </li>
              <li>
                <span className="tick">
                  <Check className="ic" size={17} strokeWidth={3} />
                </span>
                <span>
                  <b>Complete range</b> — {CATALOG.length} categories, {nItems}+ products
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="wrap">
        <div className="stats">
          <div className="stat">
            <b>{CATALOG.length}</b>
            <span>Product ranges</span>
          </div>
          <div className="stat">
            <b>{nItems}+</b>
            <span>Products &amp; concentrates</span>
          </div>
          <div className="stat">
            <b>1–50 KG</b>
            <span>Pack sizes</span>
          </div>
          <div className="stat">
            <b>110044</b>
            <span>Badarpur, Delhi</span>
          </div>
        </div>
      </div>

      <section>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2>Product Ranges</h2>
              <p>Every range with full packing details and rates. Click any category to see the complete price list.</p>
            </div>
            <Link className="btn btn-outline" href="/products">
              Browse all
            </Link>
          </div>
          <div className="grid-cats">
            {CATALOG.map((c) => (
              <ProductCard key={c.slug} cat={c} />
            ))}
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 10 }}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2>Why Spaks Global Ideas</h2>
              <p>Built for cleaning-product makers, distributors and housekeeping buyers.</p>
            </div>
          </div>
          <div className="features">
            <div className="feat">
              <div className="ico">
                <IndianRupee className="ic" size={24} />
              </div>
              <h3>Factory rates</h3>
              <p>Direct-from-factory pricing, GST paid on every range — the rate you see is the rate you pay.</p>
            </div>
            <div className="feat">
              <div className="ico">
                <FlaskConical className="ic" size={24} />
              </div>
              <h3>Concentrates</h3>
              <p>Every product lists its dilution ratio, so you know exactly how much finished cleaner it makes.</p>
            </div>
            <div className="feat">
              <div className="ico">
                <Palette className="ic" size={24} />
              </div>
              <h3>Colours &amp; perfumes</h3>
              <p>High-powder pure colours and oil- or water-based perfumes to match any product line.</p>
            </div>
            <div className="feat">
              <div className="ico">
                <Layers className="ic" size={24} />
              </div>
              <h3>R1–R9 (Taski type)</h3>
              <p>
                A complete Taski-type series — bathroom, hard surface, glass, furniture polish, room freshener,
                toilet and floor care.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="banner">
            <div>
              <h2>Need the full price list?</h2>
              <p>WhatsApp us and we’ll share the latest rate list. Working hours: {HOURS}.</p>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <a className="btn btn-wa" href={WA} target="_blank" rel="noopener noreferrer">
                WhatsApp {PHONE_DISPLAY}
              </a>
              <a className="btn btn-ghost" href={`tel:${PHONE_DIAL}`}>
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
