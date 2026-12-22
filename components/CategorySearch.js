'use client';

import { useState } from 'react';
import { CATALOG } from '@/data/catalog';
import ProductCard from './ProductCard';

export default function CategorySearch() {
  const [q, setQ] = useState('');
  const needle = q.trim().toLowerCase();
  const list = needle
    ? CATALOG.filter((c) => (c.title + ' ' + c.blurb).toLowerCase().includes(needle))
    : CATALOG;

  return (
    <>
      <input
        className="search"
        type="search"
        placeholder="Search ranges… e.g. floor, perfume, dish wash"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        aria-label="Search product ranges"
      />
      {list.length ? (
        <div className="grid-cats" id="grid">
          {list.map((c) => (
            <ProductCard key={c.slug} cat={c} />
          ))}
        </div>
      ) : (
        <p className="note">No range matches “{q}”. Try “floor”, “perfume”, “dish wash” or <a href="/contact/">ask us on WhatsApp</a>.</p>
      )}
    </>
  );
}
