function QuoteCard({ quote, loading, error }) {
  return (
    <div className="quote-card">
      <span aria-hidden="true">❝</span>

      {loading ? (
        <p>Loading daily inspiration...</p>
      ) : error ? (
        <p role="alert">{error}</p>
      ) : quote?.quote ? (
        <>
          <h3>{quote.quote}</h3>
          <p>— {quote.author || "Unknown author"}</p>
        </>
      ) : (
        <p>Daily inspiration is not available right now.</p>
      )}
    </div>
  );
}

export default QuoteCard;
