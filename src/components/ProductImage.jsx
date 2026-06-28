import { getImage } from "../utils/getImage";

/**
 * Renders an image from src/assets/images by filename.
 * If the file hasn't been uploaded/added yet, shows a simple grey
 * placeholder box instead of a broken image icon.
 */
function ProductImage({ filename, alt = "", className = "", style = {} }) {
  const src = getImage(filename);

  if (!src) {
    return (
      <div
        className={`product-image-fallback ${className}`}
        style={{
          width: "100%",
          height: "100%",
          minHeight: 60,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#e8e8e8",
          color: "#999",
          fontSize: 11,
          textAlign: "center",
          borderRadius: 8,
          ...style,
        }}
      >
        {alt || "Image"}
      </div>
    );
  }

  return <img src={src} alt={alt} className={className} style={style} />;
}

export default ProductImage;
