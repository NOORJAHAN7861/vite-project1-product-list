import { useState } from 'react';
import { products } from './data/products';
import ProductCard from './components/ProductCard';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import SortOptions from './components/SortOptions';

function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('');

  const filtered = products
    .filter(p => p.name.toLowerCase().includes(query.toLowerCase()))
    .filter(p => !category || p.category === category)
    .sort((a, b) => {
      if (sort === 'priceAsc') return a.price - b.price;
      if (sort === 'priceDesc') return b.price - a.price;
      if (sort === 'rating') return b.rating - a.rating;
      return 0;
    });

  return (
    <div>
      <h1>Product Listing</h1>
      <SearchBar setQuery={setQuery} />
      <CategoryFilter setCategory={setCategory} />
      <SortOptions setSort={setSort} />

      {/* Horizontal scrollable flex container */}
      <div className="flex overflow-x-auto gap-4 p-4 scroll-container">
        {filtered.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

export default App;