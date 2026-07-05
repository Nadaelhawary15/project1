import Card from "./Card.jsx";

function Grid({ products }) {
  if (products.length === 0) {
    return (
      <div className="grid-empty">
        No items on this aisle. Try a different filter.
      </div>
    );
  }

  return (
    <div className="grid">
      {products.map((product) => (
        <Card key={product.id} product={product} />
      ))}
    </div>
  );
}

export default Grid;