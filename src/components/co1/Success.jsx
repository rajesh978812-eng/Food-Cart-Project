function Success() {
  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>Payment Successful! 🎉</h1>
      <p>Your order has been placed.</p>

      <a 
        href="/"
        style={{
          padding: "10px 20px",
          background: "blue",
          color: "#fff",
          display: "inline-block",
          textDecoration: "none",
          marginTop: "20px"
        }}
      >
        Go to Home
      </a>
    </div>
  );
}

export default Success;
