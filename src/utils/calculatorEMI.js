
const calculateEMI = (amount, annualInterest, tenureYears) => {
  const monthlyRate = annualInterest / 12 / 100;
  const totalMonths = tenureYears * 12;

  // Zero interest calculation
  if (monthlyRate === 0) {
    const emi = amount / totalMonths;

    return {
      emi,
      principal: amount,
      totalPayment: amount,
      totalInterest: 0,
    };
  }

  const power = Math.pow(1 + monthlyRate, totalMonths);

  const emi =
    (amount * monthlyRate * power) / (power - 1);

  const totalPayment = emi * totalMonths;
  const totalInterest = totalPayment - amount;

  return {
    emi,
    principal: amount,
    totalPayment,
    totalInterest,
  };
};

export default calculateEMI;
