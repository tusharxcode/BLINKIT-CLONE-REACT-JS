import ProductCard from "./ProductCard";

function ProductSection({ section, cart, onAdd, onRemove }) {
  return (
    <section className="productsection">
      <div className="headingrow">
        <h2 className="headingh2">{section.title}</h2>
      </div>
      <div className="productrow">
        {section.products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            quantity={cart?.[product.id]?.quantity ?? 0}
            onAdd={onAdd}
            onRemove={onRemove}
          />
        ))}
      </div>
    </section>
  );
}

export default ProductSection;
