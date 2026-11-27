import { useEffect, useState } from "react";

function QuoteWidget() {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchQuote() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://dummyjson.com/quotes/random",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch quote");
        }

        const data = await response.json();
        setQuote(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Unable to load quote. Please try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchQuote();

    return () => controller.abort();
  }, []);

  if (loading) {
    return <p>Loading motivational quote...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className="stat-card" style={{ marginTop: "20px" }}>
      <h2>💡 Daily Motivation</h2>
      <p>"{quote.quote}"</p>
      <p>— {quote.author}</p>
    </div>
  );
}

export default QuoteWidget;