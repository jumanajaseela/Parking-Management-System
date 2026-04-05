import { useState } from "react";
import "../../assets/styles.css";

function Payment() {

  const [paid, setPaid] = useState(false);

  const handlePayment = () => {
    // Fake payment logic for demo
    setPaid(true);
  };

  return (
    <div className="container">

      <h1>Payment</h1>

      <div className="card">

        {!paid ? (
          <>
            <p><strong>Parking Fee:</strong> ₹50</p>

            <button className="button" onClick={handlePayment}>
              Pay Now
            </button>
          </>
        ) : (
          <>
            <h2 style={{ color: "#10b981" }}>Payment Successful ✅</h2>
            <p>Your parking payment has been completed.</p>
          </>
        )}

      </div>

    </div>
  );
}

export default Payment;