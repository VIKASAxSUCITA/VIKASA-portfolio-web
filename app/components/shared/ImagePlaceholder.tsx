type ImagePlaceholderProps = {
  className?: string;
  width?: number;
  height?: number;
};

/** Empty media box that keeps the original image slot size. */
export default function ImagePlaceholder({
  className,
  width,
  height,
}: ImagePlaceholderProps) {
  return (
    <span
      className={["image-placeholder", className].filter(Boolean).join(" ")}
      style={
        width || height
          ? {
              width: width ? `${width}px` : undefined,
              height: height ? `${height}px` : undefined,
            }
          : undefined
      }
      aria-hidden
    />
  );
}
