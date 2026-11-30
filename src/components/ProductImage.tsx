import React from "react";

interface ProductImageProps {
  src: string;
  alt: string;
  eager?: boolean;
  className?: string;
}

export const ProductImage: React.FC<ProductImageProps> = ({
  src,
  alt,
  eager = false,
  className = "h-full w-full object-contain",
}) => {
  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={className}
    />
  );
};
