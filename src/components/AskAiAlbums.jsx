import React, { useState } from "react";

// Uses your live Render URL in production, or localhost in dev
// (If you use Vite instead of Create React App, change process.env.REACT_APP_API_URL to import.meta.env.VITE_API_URL)
const API_BASE_URL =
  process.env.REACT_APP_API_URL || "http://localhost:8080";

export default function AskAiAlbums() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAsk = async (e) => {
    e.preventDefault();
    if (!question.trim()) return;

    setLoading(true);
    setError("");
    setAnswer("");

    try {
      // Adjust 'token' if your login code saves the JWT under a different key in localStorage
      const token = localStorage.getItem("token");

      const response = await fetch(`${API_BASE_URL}/api/v1/ai/albums/ask`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        // Ensure 'question' matches the field name in your backend controller DTO
        body: JSON.stringify({ question }),
      });

      if (!response.ok) {
        const errText = await response.text();
        throw new Error(errText || `Request failed (${response.status})`);
      }

      const contentType = response.headers.get("content-type") || "";
      if (contentType.includes("application/json")) {
        const data = await response.json();
        setAnswer(data.answer || data.response || JSON.stringify(data));
      } else {
        const text = await response.text();
        setAnswer(text);
      }
    } catch (err) {
      setError(err.message || "Something went wrong while asking AI.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.card}>
      <h3 style={styles.title}>Ask AI About Your Albums</h3>
      <form onSubmit={handleAsk} style={styles.form}>
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="e.g., Which album has my sunset or beach photos?"
          disabled={loading}
          style={styles.input}
        />
        <button type="submit" disabled={loading || !question.trim()} style={styles.button}>
          {loading ? "Thinking..." : "Ask"}
        </button>
      </form>

      {error && <div style={styles.error}>{error}</div>}

      {answer && (
        <div style={styles.answerBox}>
          <strong>AI Answer:</strong>
          <p style={styles.answerText}>{answer}</p>
        </div>
      )}
    </div>
  );
}

const styles = {
  card: {
    maxWidth: "700px",
    margin: "20px auto",
    padding: "20px",
    borderRadius: "12px",
    border: "1px solid #e2e8f0",
    backgroundColor: "#ffffff",
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
  },
  title: {
    margin: "0 0 12px 0",
    fontSize: "18px",
    color: "#1e293b",
  },
  form: {
    display: "flex",
    gap: "10px",
  },
  input: {
    flex: 1,
    padding: "10px 14px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    fontSize: "14px",
  },
  button: {
    padding: "10px 20px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#2563eb",
    color: "#ffffff",
    fontWeight: "600",
    cursor: "pointer",
  },
  error: {
    marginTop: "12px",
    padding: "10px",
    borderRadius: "8px",
    backgroundColor: "#fef2f2",
    color: "#b91c1c",
    fontSize: "14px",
  },
  answerBox: {
    marginTop: "16px",
    padding: "14px",
    borderRadius: "8px",
    backgroundColor: "#f8fafc",
    border: "1px solid #e2e8f0",
    color: "#0f172a",
    fontSize: "14px",
  },
  answerText: {
    margin: "6px 0 0 0",
    whiteSpace: "pre-wrap",
    lineHeight: "1.5",
  },
};