"use client";

export default function HomePage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: 24,
        textAlign: "center",
      }}
    >
      <h1>You are logged out</h1>
      <p>This is the public landing screen deployed to Play Store.</p>

      {/* Example phone input for future OTP login */}
      <input
        type="tel"
        placeholder="Enter phone number"
        style={{
          marginTop: 16,
          padding: 10,
          width: "220px",
        }}
      />

      <button
        style={{
          marginTop: 16,
          padding: "10px 18px",
          cursor: "pointer",
        }}
        onClick={() => alert("Login not implemented")}
      >
        Login
      </button>
    </main>
  );
}