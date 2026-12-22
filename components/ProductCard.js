import Link from 'next/link';
import { GALLERY } from '@/data/catalog';

export default function ProductCard({ cat }) {
  const imgs = GALLERY[cat.slug] || [];
  const img = imgs[0];
  const n = cat.items.length;
  return (
    <Link
      className="cat"
      href={`/products/${cat.slug}`}
      data-name={(cat.title + ' ' + cat.blurb).toLowerCase()}
    >
      <div className="thumb">
        {img ? <img src={img} alt={cat.title} loading="lazy" /> : null}
      </div>
      <div className="body">
        <h3>{cat.title}</h3>
        <p>{cat.blurb}</p>
        <div className="meta">
          <span>
            {n} product{n === 1 ? '' : 's'}
          </span>
          <span>View rates →</span>
        </div>
      </div>
    </Link>
  );
}
