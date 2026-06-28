import { Link } from "react-router-dom";
import ProductImage from "./ProductImage";

function ProductCard({ product, quantity = 0, onAdd, onRemove }) {
  const handleAdd = () => onAdd?.(product);
  const handleIncrement = () => onAdd?.(product);
  const handleDecrement = () => onRemove?.(product);

  return (
    <div className="productitems">
      <div className="productimage">
        <Link to={`/product/${product.id}`}>
          <ProductImage filename={product.image} alt={product.name} width="70%" />
        </Link>
        <p>
          <i
            style={{ color: "green", width: "9px" }}
            className="fa-solid fa-stopwatch"
          ></i>
          {" "}
          {product.deliveryTime}
        </p>
      </div>
      <div className="productcontent">
        <h3>
          <Link to={`/product/${product.id}`} style={{ color: "inherit" }}>
            {product.name}
          </Link>
        </h3>
        <p>{product.quantity}</p>
        <div className="btn-price-outer">
          <b>₹{product.price}</b>

          {quantity === 0 ? (
            <button
              onClick={handleAdd}
              style={{
                width: "45%",
                padding: "7px 12px",
                color: "green",
                borderRadius: "10%",
                border: "1px solid #328839",
                backgroundColor: "#f7fff9",
              }}
            >
              ADD
            </button>
          ) : (
            <div
              style={{
                width: "45%",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "7px 10px",
                color: "white",
                borderRadius: "10%",
                border: "1px solid #328839",
                backgroundColor: "#328839",
              }}
            >
              <button
                onClick={handleDecrement}
                style={{
                  background: "none",
                  border: "none",
                  color: "white",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                -
              </button>
              <span>{quantity}</span>
              <button
                onClick={handleIncrement}
                style={{
                  background: "none",
                  border: "none",
                  color: "white",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
