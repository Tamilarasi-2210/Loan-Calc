
import { IndianRupee, TrendingUp, Wallet } from "lucide-react";

const formatCurrency = (value) =>
  `₹${value.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const EMISummary = ({ result }) => {
  if (!result) return null;

  return (
    <section className="emi-summary">
      <div className="summary-heading">
        <h2>Your Loan Summary</h2>
        <p>Here is your estimated repayment breakdown.</p>
      </div>

      <div className="emi-highlight">
        <span>Monthly EMI</span>
        <h1>{formatCurrency(result.emi)}</h1>
        <p>Estimated monthly payment</p>
      </div>

      <div className="summary-details">
        <div className="summary-item">
          <Wallet size={20} />
          <div>
            <span>Principal Amount</span>
            <h3>{formatCurrency(result.principal)}</h3>
          </div>
        </div>

        <div className="summary-item">
          <TrendingUp size={20} />
          <div>
            <span>Total Interest</span>
            <h3>{formatCurrency(result.totalInterest)}</h3>
          </div>
        </div>

        <div className="summary-item">
          <IndianRupee size={20} />
          <div>
            <span>Total Payment</span>
            <h3>{formatCurrency(result.totalPayment)}</h3>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EMISummary;
