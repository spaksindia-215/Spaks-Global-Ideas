import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CATALOG, GALLERY, WA, PHONE_DISPLAY, PHONE_DIAL, HOURS } from '@/data/catalog';

export const dynamicParams = false;

export function generateStaticParams() {
  return CATALOG.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const cat = CATALOG.find((c) => c.slug === slug);
  if (!cat) return {};
  return { title: cat.title, description: cat.blurb };
}

function money(n) {
  return '₹' + Number(n).toLocaleString('en-IN');
}

function RateCell({ item }) {
  if (item.on_request) {
    return <span className="onreq">Call for price</span>;
  }
  const unit = item.unit || '';
  return (item.rates || []).map(([label, price], i) => (
    <div className="r" key={i}>
      <b>{money(price)}</b>
      <span>{label ? label : unit}</span>
    </div>
  ));
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  const idx = CATALOG.findIndex((c) => c.slug === slug);
  if (idx === -1) notFound();

  const cat = CATALOG[idx];
  const prev = idx > 0 ? CATALOG[idx - 1] : null;
  const next = idx < CATALOG.length - 1 ? CATALOG[idx + 1] : null;
  const imgs = (GALLERY[cat.slug] || []).slice(0, 6);
  const waHref = `${WA}?text=${encodeURIComponent('Hello! I want to enquire about ' + cat.title + ' products.')}`;
  const hasCode = cat.items.some((it) => it.code);
  const hasDilution = cat.items.some((it) => it.dilution);
  const note =
    cat.note ||
    'All rates are GST paid — no extra tax. Minimum order as per pack size. Rates subject to change without notice.';

  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <div className="crumbs">
            <Link href="/">Home</Link> / <Link href="/products">Products</Link> / <span>{cat.title}</span>
          </div>
          <h1>{cat.title}</h1>
          <p>{cat.blurb}</p>
        </div>
      </div>
      <section style={{ paddingTop: 34 }}>
        <div className="wrap">
          {imgs.length > 0 && (
            <div className="gallery">
              {imgs.map((src, i) => (
                <figure key={src + i}>
                  <img src={src} alt={`${cat.title} product photo`} loading="lazy" />
                </figure>
              ))}
            </div>
          )}
          <div className="table-wrap mcards">
            <table className="price cards">
              <thead>
                <tr>
                  <th>No.</th>
                  <th className="col-name">Name of Product</th>
                  {hasCode && <th className="col-code">Code of Product</th>}
                  {hasDilution && <th className="col-dil">Dilution</th>}
                  <th className="col-pack">Minimum Packing</th>
                  <th className="col-rate">Rate / KG / LTR</th>
                </tr>
              </thead>
              <tbody>
                {cat.items.map((it, i) => (
                  <tr key={i}>
                    <td className="num">{i + 1}</td>
                    <td className="pname-cell">
                      <div className="pname">{it.name}</div>
                      {it.variants ? (
                        <div className="pvar">
                          <b>Fragrances / variants:</b> {it.variants}
                        </div>
                      ) : null}
                      {it.note ? <div className="pnote">{it.note}</div> : null}
                      {it.req ? <div className="preq">{it.req}</div> : null}
                    </td>
                    {hasCode && (
                      <td data-l="Code of Product">
                        {it.code ? <span className="pcode">{it.code}</span> : <span className="pdash">—</span>}
                      </td>
                    )}
                    {hasDilution && (
                      <td data-l="Dilution">
                        {it.dilution ? <span className="pdil">{it.dilution}</span> : <span className="pdash">—</span>}
                      </td>
                    )}
                    <td data-l="Minimum Packing">
                      <div className="tpack">{it.pack || '—'}</div>
                    </td>
                    <td className="rate" data-l="Rate / KG / LTR">
                      <RateCell item={it} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="note" style={{ marginTop: 20 }}>
            {note}
          </p>
          <div className="after">
            <div className="pn">
              {prev && (
                <Link className="btn btn-outline" href={`/products/${prev.slug}`}>
                  ← {prev.title}
                </Link>
              )}
              {next && (
                <Link className="btn btn-outline" href={`/products/${next.slug}`}>
                  {next.title} →
                </Link>
              )}
            </div>
            <a className="btn btn-wa" href={waHref} target="_blank" rel="noopener noreferrer">
              Enquire on WhatsApp
            </a>
          </div>
        </div>
      </section>
      <div className="wrap">
        <div className="banner">
          <div>
            <h2>Need bulk rates or a mixed order?</h2>
            <p>Send your requirement on WhatsApp or call us during working hours ({HOURS}).</p>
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
    </>
  );
}
