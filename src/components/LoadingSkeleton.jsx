function LoadingSkeleton({ variant = "quote" }) {
  if (variant === "quote") {
    return (
      <div className="quote-card loading-skeleton-card" aria-label="Loading quote" aria-busy="true">
        <div className="skeleton-line skeleton-line-short" />
        <div className="skeleton-line" />
        <div className="skeleton-line skeleton-line-medium" />
        <div className="skeleton-line skeleton-line-author" />
      </div>
    );
  }

  return (
    <div className="loading-skeleton-list" aria-label="Loading content" aria-busy="true">
      {[1, 2, 3].map((item) => (
        <div className="loading-skeleton-row" key={item}>
          <div className="skeleton-circle" />
          <div className="loading-skeleton-copy">
            <div className="skeleton-line skeleton-line-medium" />
            <div className="skeleton-line skeleton-line-short" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default LoadingSkeleton;
