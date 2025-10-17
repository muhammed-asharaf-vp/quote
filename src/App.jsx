import React, { useEffect, useState } from "react";

function App() {
  const [quotes, setQuotes] = useState([]);

  // useEffect runs once when the page loads
  useEffect(() => {
    fetch("https://dummyjson.com/quotes")
      .then((response) => response.json())
      .then((data) => {
        // Take first 10 quotes
        setQuotes(data.quotes.slice(0, 10));
      })
      .catch((error) => console.error("Error fetching quotes:", error));
  }, []);

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>📜 Quotes List</h1>
      {quotes.length === 0 ? (
        <p>Loading quotes...</p>
      ) : (
        quotes.map((quote) => (
          <h1 key={quote.id} style={{ fontSize: "20px", margin: "10px 0" }}>
            “{quote.quote}” — {quote.author}
          </h1>
        ))
      )}
    </div>
  );
}

export default App;
