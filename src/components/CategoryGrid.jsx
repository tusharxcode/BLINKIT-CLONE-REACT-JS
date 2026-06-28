import { Link } from "react-router-dom";
import ProductImage from "./ProductImage";
import { categoryRowOne, categoryRowTwo } from "../data/products";

function CategoryGrid() {
  return (
    <>
      <h2>Shop by category</h2>

      <section className="cart-items-part1">
        {categoryRowOne.map((item) => (
          <Link
            className="item"
            key={item.id}
            to={`/category/${item.categoryId}`}
            title={item.label}
          >
            <ProductImage filename={item.image} alt={item.label} />
          </Link>
        ))}
      </section>

      <section className="cart-items-part2">
        {categoryRowTwo.map((item) => (
          <Link
            className="item"
            key={item.id}
            to={`/category/${item.categoryId}`}
            title={item.label}
          >
            <ProductImage filename={item.image} alt={item.label} />
          </Link>
        ))}
      </section>
    </>
  );
}

export default CategoryGrid;
