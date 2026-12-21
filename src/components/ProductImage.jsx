export const PLACEHOLDER_IMAGE = "/img/mainimg.png";

export const ProductImage = ({ src, alt, className }) => (
  <img
    className={className}
    src={src || PLACEHOLDER_IMAGE}
    alt={alt}
    loading="lazy"
    onError={(e) => {
      // getAttribute, not .src: the browser resolves relative paths into a full URL
      if (e.currentTarget.getAttribute("src") !== PLACEHOLDER_IMAGE) {
        e.currentTarget.src = PLACEHOLDER_IMAGE;
      }
    }}
  />
);
