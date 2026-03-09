"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          background: "#010b14",
          color: "#cce8f4",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: 20,
          padding: 32,
          textAlign: "center",
        }}
      >
        <h2 style={{ color: "#f97316", fontSize: 20, margin: 0 }}>
          Critical Error
        </h2>
        {error?.message && (
          <p style={{ color: "rgba(249,115,22,0.6)", fontSize: 13, maxWidth: 400 }}>
            {error.message}
          </p>
        )}
        <button
          onClick={reset}
          style={{
            padding: "10px 24px",
            background: "rgba(249,115,22,0.1)",
            border: "1px solid rgba(249,115,22,0.5)",
            color: "#f97316",
            borderRadius: 3,
            cursor: "pointer",
            fontSize: 13,
          }}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
