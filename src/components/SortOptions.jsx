function SortOptions({ setSort }) {
  return (
    <select onChange={e => setSort(e.target.value)}>
      <option value="">Sort</option>
      <option value="priceAsc">Price: Low to High</option>
      <option value="priceDesc">Price: High to Low</option>
      <option value="rating">Rating</option>
    </select>
  );
}
export default SortOptions;