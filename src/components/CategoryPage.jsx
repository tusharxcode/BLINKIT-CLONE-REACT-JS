import { useParams, Link } from "react-router-dom";
import ProductCard from "./ProductCard";
import { allProducts, categoryLabels } from "../data/products";

function CategoryPage({ cart, onAdd, onRemove }) {
  const { categoryId } = useParams();

  const products = allProducts.filter((p) => p.categoryId === categoryId);
  const title = categoryLabels[categoryId] || "Category";

  return (
    <section className="productsection" style={{ paddingTop: 110, minHeight: "60vh" }}>
      <nav style={{ fontSize: 13, color: "#8d8b8b", margin: "10px 0" }}>
        <Link to="/" style={{ color: "#3c7f17" }}>
          Home
        </Link>
        {" / "}
        <span>{title}</span>
      </nav>

      <div className="headingrow" style={{ display: "block", marginBottom: 10 }}>
        <h2 className="headingh2" style={{ visibility: "visible" }}>
          {title}
        </h2>
        <p style={{ color: "#8d8b8b", fontSize: 14, marginTop: 4 }}>
          {products.length} {products.length === 1 ? "item" : "items"}
        </p>
      </div>

      {products.length === 0 ? (
        <p style={{ color: "#8d8b8b", margin: "30px 0" }}>
          No products available in this category yet. More items are being
          added soon!
        </p>
      ) : (
        <div className="productrow">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              quantity={cart?.[product.id]?.quantity ?? 0}
              onAdd={onAdd}
              onRemove={onRemove}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default CategoryPage;
