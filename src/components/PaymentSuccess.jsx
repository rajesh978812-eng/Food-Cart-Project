import { Link } from "react-router-dom";
export const PaymentSuccess = () => {
  return (
    <div className="success-container">
      <div className="success-icon">✔</div>
      <h1>Payment Successful</h1>
      <p>Thank you for ordering. Your payment is successfully completed.</p>
      <Link to="/" className="btn-primary">Go To Home Page</Link>
    </div>
  )
}
