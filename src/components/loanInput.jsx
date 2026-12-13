import { useState } from "react";
import { IndianRupee, Percent, CalendarDays } from "lucide-react";

const LoanInputs = ({ onCalculate }) => {
  const [amount, setAmount] = useState("500000");
  const [interest, setInterest] = useState("10");
  const [tenure, setTenure] = useState("5");
  const [errors, setErrors] = useState({});

  // Handle input changes
  const handleChange = (field, value) => {
    if (field === "amount") setAmount(value);
    if (field === "interest") setInterest(value);
    if (field === "tenure") setTenure(value);

    setErrors((prev) => ({
      ...prev,
      [field]: "",
    }));
  };

  // Validate and calculate EMI
  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    const loanAmount = Number(amount);
    const interestRate = Number(interest);
    const loanTenure = Number(tenure);

    // Amount validation
    if (amount.trim() === "") {
      newErrors.amount = "Loan amount is required";
    } else if (
      !Number.isFinite(loanAmount) ||
      loanAmount < 10000 ||
      loanAmount > 10000000
    ) {
      newErrors.amount = "Amount must be between ₹10,000 and ₹1 Crore";
    }

    // Interest validation
    if (interest.trim() === "") {
      newErrors.interest = "Interest rate is required";
    } else if (
      !Number.isFinite(interestRate) ||
      interestRate < 0 ||
      interestRate > 30
    ) {
      newErrors.interest = "Interest rate must be between 0% and 30%";
    }

    // Tenure validation
    if (tenure.trim() === "") {
      newErrors.tenure = "Loan tenure is required";
    } else if (
      !Number.isInteger(loanTenure) ||
      loanTenure < 1 ||
      loanTenure > 30
    ) {
      newErrors.tenure = "Tenure must be between 1 and 30 years";
    }

    setErrors(newErrors);

    // Stop if validation fails
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    // Send valid values to parent component
    onCalculate({
      amount: loanAmount,
      interest: interestRate,
      tenure: loanTenure,
    });
  };

  return (
    <section className="loan-input-card">
      <div className="section-heading">
        <h2>Loan Details</h2>
        <p>Enter your loan information below</p>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Loan Amount */}
        <div className="form-group">
          <label>Loan Amount</label>

          <div className="input-wrapper">
            <IndianRupee size={18} />
            <input
              type="number"
              value={amount}
              min="10000"
              max="10000000"
              onChange={(e) => handleChange("amount", e.target.value)}
            />
          </div>

          {errors.amount && <p className="error-message">{errors.amount}</p>}

          <input
            type="range"
            min="10000"
            max="10000000"
            step="10000"
            value={amount === "" ? 10000 : amount}
            onChange={(e) => handleChange("amount", e.target.value)}
          />

          <div className="range-labels">
            <span>₹10,000</span>
            <span>₹1 Crore</span>
          </div>
        </div>

        {/* Interest Rate */}
        <div className="form-group">
          <label>Interest Rate (% p.a.)</label>

          <div className="input-wrapper">
            <Percent size={18} />
            <input
              type="number"
              value={interest}
              min="0"
              max="30"
              step="0.1"
              onChange={(e) => handleChange("interest", e.target.value)}
            />
          </div>

          {errors.interest && (
            <p className="error-message">{errors.interest}</p>
          )}

          <input
            type="range"
            min="0"
            max="30"
            step="0.1"
            value={interest === "" ? 0 : interest}
            onChange={(e) => handleChange("interest", e.target.value)}
          />

          <div className="range-labels">
            <span>0%</span>
            <span>30%</span>
          </div>
        </div>

        {/* Loan Tenure */}
        <div className="form-group">
          <label>Loan Tenure (Years)</label>

          <div className="input-wrapper">
            <CalendarDays size={18} />
            <input
              type="number"
              value={tenure}
              min="1"
              max="30"
              step="1"
              onChange={(e) => handleChange("tenure", e.target.value)}
            />
          </div>

          {errors.tenure && <p className="error-message">{errors.tenure}</p>}

          <input
            type="range"
            min="1"
            max="30"
            step="1"
            value={tenure === "" ? 1 : tenure}
            onChange={(e) => handleChange("tenure", e.target.value)}
          />

          <div className="range-labels">
            <span>1 Year</span>
            <span>30 Years</span>
          </div>
        </div>

        <button type="submit" className="calculate-btn">
          Calculate EMI
        </button>
      </form>
    </section>
  );
};

export default LoanInputs;
