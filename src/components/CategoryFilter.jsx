function CategoryFilter({ setCategory }) {
  return (
    <select onChange={e => setCategory(e.target.value)}>
      <option value="">All</option>
      <option value="Electronics">Electronics</option>
      <option value="Footwear">Footwear</option>
    </select>
  );
}
export default CategoryFilter;