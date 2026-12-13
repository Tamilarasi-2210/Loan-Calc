import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const LoanBreakdown = ({ result }) => {
  if (!result) return null;

  const data = [
    { name: "Principal", value: result.principal },
    { name: "Interest", value: result.totalInterest },
  ];

  const formatCurrency = (value) =>
    `₹${value.toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    })}`;

  return (
    <section className="breakdown-card">
      <h2>Loan Breakdown</h2>
      <p>Principal vs total interest</p>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="45%"
              innerRadius={55}
              outerRadius={95}
              paddingAngle={3}
              stroke="none"
            >
              <Cell fill="#2563eb" />
              <Cell fill="#06b6d4" />
            </Pie>

            <Tooltip formatter={(value) => formatCurrency(value)} />

            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
};

export default LoanBreakdown;
