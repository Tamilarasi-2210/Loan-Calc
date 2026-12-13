import { useState } from "react";
import "./App.css";
import Header from "./components/header";
import LoanInputs from "./components/loanInput";
import calculateEMI from "./utils/calculatorEMI";
import EMISummary from "./components/loanSummary";
import LoanBreakdown from "./components/loanBreakDown";

function App() {
  const [theme, setTheme] = useState("light");
  const [emiResult, setEmiResult] = useState(null);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const handleCalculate = (data) => {
    const result = calculateEMI(data.amount, data.interest, data.tenure);

    setEmiResult(result);
  };


return (
  <div className={`app ${theme}`}>
    <Header theme={theme} onToggleTheme={toggleTheme} />

    <main className="main-content">
      {/* Hero Banner */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>
            Loan EMI <span>Calculator</span>
          </h1>
          <p>Plan your monthly payments with confidence.</p>
          <p>Smart. Simple. Secure.</p>
        </div>

        <img
          src="/LoanWise EMI Calculator Banner.png"
          alt="LoanWise financial planning illustration"
          className="hero-image"
        />
      </section>

      {/* Calculator Layout */}
      <section className="calculator-layout">

        {/* Left Side - Loan Inputs */}
        <div className="loan-input-panel">
          <LoanInputs onCalculate={handleCalculate} />
        </div>

        {/* Right Side - Results */}
        <div className="loan-results-panel">
          <EMISummary result={emiResult} />
          <LoanBreakdown result={emiResult} />
        </div>

      </section>

      {/* About Section */}
      <section id="about" className="info-section">
        <h2>About LoanWise</h2>
        <p>
          LoanWise helps you estimate your monthly loan payments
          based on your loan amount, interest rate and repayment
          tenure. Plan your finances with a simple EMI calculator.
        </p>
      </section>

      {/* FAQ Section */}
      <section id="faqs" className="info-section">
        <h2>Frequently Asked Questions</h2>

        <div className="faq-list">
          <details>
            <summary>What is EMI?</summary>
            <p>
              EMI stands for Equated Monthly Instalment. It is the
              fixed monthly payment made towards repaying a loan.
            </p>
          </details>

          <details>
            <summary>How is EMI calculated?</summary>
            <p>
              EMI is calculated using the loan amount, monthly
              interest rate and total number of monthly payments.
            </p>
          </details>

          <details>
            <summary>Can I calculate EMI with 0% interest?</summary>
            <p>
              Yes. Your EMI will be the loan amount divided by
              the total number of months.
            </p>
          </details>

          <details>
            <summary>Are these EMI results exact bank offers?</summary>
            <p>
              No. These are estimates. Actual loan terms may vary
              depending on the lender and additional charges.
            </p>
          </details>
        </div>
      </section>
    </main>
  </div>
);


}

export default App;
