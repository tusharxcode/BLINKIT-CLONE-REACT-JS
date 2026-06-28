// Vite's import.meta.glob eagerly imports every image in this folder at build time,
// so components can just reference images by filename string (from data/products.js)
// instead of writing a separate `import` line for every single picture.
const imageModules = import.meta.glob("../assets/images/*", {
  eager: true,
  import: "default",
});

const imageMap = {};
for (const path in imageModules) {
  const filename = path.split("/").pop();
  imageMap[filename] = imageModules[path];
}

/**
 * Get the imported image URL for a given filename.
 * Returns undefined if the image hasn't been added yet -
 * components should fall back to a placeholder in that case.
 */
export function getImage(filename) {
  return imageMap[filename];
}
