import ProductImage from "./ProductImage";
import { orderBannerItems } from "../data/products";

function OrderBanner() {
  return (
    <section className="order-banner">
      {orderBannerItems.map((item) => (
        <div className="order-banner-items" key={item.id}>
          <ProductImage filename={item.image} alt={item.id} />
        </div>
      ))}
    </section>
  );
}

export default OrderBanner;
