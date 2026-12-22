import Link from 'next/link';

export const metadata = {
  title: 'Page not found',
};

export default function NotFound() {
  return (
    <div className="page-head">
      <div className="wrap">
        <div className="crumbs">
          <Link href="/">Home</Link> / <span>404</span>
        </div>
        <h1>Page not found</h1>
        <p>The page you are looking for does not exist. Browse our product ranges for the full price list.</p>
        <div style={{ display: 'flex', gap: 12, marginTop: 22, flexWrap: 'wrap' }}>
          <Link className="btn btn-wa" href="/products">
            View Products &amp; Rates
          </Link>
          <Link className="btn btn-ghost" href="/">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
