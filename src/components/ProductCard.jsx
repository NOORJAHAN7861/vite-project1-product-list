function ProductCard({ product }) {
  return (
    <div>
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>
      <p>Rating: {product.rating}</p>
      <button onClick={() => console.log(product.name)}>Add to Cart</button>
    </div>
  );
}
export default ProductCard;