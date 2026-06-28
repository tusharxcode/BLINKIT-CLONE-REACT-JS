import { useParams, Link, Navigate } from "react-router-dom";
import ProductImage from "./ProductImage";
import ProductCard from "./ProductCard";
import {
  getProductById,
  getRelatedProducts,
  categoryLabels,
} from "../data/products";

function ProductDetailPage({ cart, onAdd, onRemove }) {
  const { productId } = useParams();
  const product = getProductById(productId);

  if (!product) {
    return <Navigate to="/" replace />;
  }

  const quantity = cart?.[product.id]?.quantity ?? 0;
  const related = getRelatedProducts(product, 4);
  const categoryLabel = categoryLabels[product.categoryId] || "Category";

  return (
    <section className="productsection" style={{ paddingTop: 110, minHeight: "60vh" }}>
      <nav style={{ fontSize: 13, color: "#8d8b8b", margin: "10px 0" }}>
        <Link to="/" style={{ color: "#3c7f17" }}>
          Home
        </Link>
        {" / "}
        <Link to={`/category/${product.categoryId}`} style={{ color: "#3c7f17" }}>
          {categoryLabel}
        </Link>
        {" / "}
        <span>{product.name}</span>
      </nav>

      <div
        style={{
          display: "flex",
          gap: 40,
          flexWrap: "wrap",
          alignItems: "flex-start",
          margin: "20px 0 40px",
        }}
      >
        <div
          style={{
            flex: "0 0 280px",
            border: "1px solid #ccc",
            borderRadius: 15,
            padding: 30,
            textAlign: "center",
          }}
        >
          <ProductImage filename={product.image} alt={product.name} width="100%" />
        </div>

        <div style={{ flex: "1 1 320px", minWidth: 280 }}>
          {product.brand && (
            <p style={{ color: "#8d8b8b", fontSize: 13, marginBottom: 6 }}>
              {product.brand}
            </p>
          )}
          <h1 style={{ fontSize: 22, marginBottom: 8, lineHeight: 1.3 }}>
            {product.name}
          </h1>
          <p style={{ color: "#8d8b8b", fontSize: 14, marginBottom: 16 }}>
            {product.quantity}
          </p>

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              backgroundColor: "#e5e5e5",
              padding: "5px 10px",
              borderRadius: 4,
              fontSize: 12,
              marginBottom: 20,
            }}
          >
            <i style={{ color: "green" }} className="fa-solid fa-stopwatch"></i>
            Delivery in {product.deliveryTime}
          </div>

          <h3 style={{ fontSize: 26, marginBottom: 20 }}>₹{product.price}</h3>

          {quantity === 0 ? (
            <button
              onClick={() => onAdd?.(product)}
              style={{
                padding: "12px 50px",
                color: "green",
                borderRadius: 8,
                border: "1px solid #328839",
                backgroundColor: "#f7fff9",
                fontSize: 16,
                fontWeight: "bold",
              }}
            >
              ADD TO CART
            </button>
          ) : (
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 20,
                padding: "10px 24px",
                color: "white",
                borderRadius: 8,
                border: "1px solid #328839",
                backgroundColor: "#328839",
                fontSize: 16,
              }}
            >
              <button
                onClick={() => onRemove?.(product)}
                style={{
                  background: "none",
                  border: "none",
                  color: "white",
                  fontWeight: "bold",
                  fontSize: 18,
                  cursor: "pointer",
                }}
              >
                -
              </button>
              <span>{quantity}</span>
              <button
                onClick={() => onAdd?.(product)}
                style={{
                  background: "none",
                  border: "none",
                  color: "white",
                  fontWeight: "bold",
                  fontSize: 18,
                  cursor: "pointer",
                }}
              >
                +
              </button>
            </div>
          )}

          {product.description && (
            <div style={{ marginTop: 30 }}>
              <h4 style={{ fontSize: 15, marginBottom: 8 }}>Product Details</h4>
              <p style={{ color: "#555", fontSize: 14, lineHeight: 1.6 }}>
                {product.description}
              </p>
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <div>
          <h2 className="headingh2" style={{ visibility: "visible", marginBottom: 15 }}>
            You may also like
          </h2>
          <div className="productrow">
            {related.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                quantity={cart?.[p.id]?.quantity ?? 0}
                onAdd={onAdd}
                onRemove={onRemove}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export default ProductDetailPage;
