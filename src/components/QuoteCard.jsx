
function QuoteCard({ quote, loading, error }) {
  return (
    <div className="quote-card">
      <span>❝</span>

      {loading ? (
        <p>Loading daily inspiration...</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <>
          <h3>{quote.quote}</h3>
          <p>— {quote.author}</p>
        </>
      )}
    </div>
  );
}

export default QuoteCard;
