// src/components/Charts/BarChartMonthly.jsx
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";
import dayjs from "dayjs";

const BarChartMonthly = ({ transactions }) => {
  const monthlyData = transactions.reduce((acc, tx) => {
    const month = dayjs(tx.date).format("MMM YYYY");
    const existing = acc.find((item) => item.name === month);
    if (!existing) {
      acc.push({
        name: month,
        income: tx.type === "income" ? tx.amount : 0,
        expense: tx.type === "expense" ? tx.amount : 0,
      });
    } else {
      if (tx.type === "income") existing.income += tx.amount;
      else existing.expense += tx.amount;
    }
    return acc;
  }, []);

  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <h2 className="text-lg font-bold mb-3">📊 Monthly Income vs Expense</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={monthlyData}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="income" fill="#4caf50" />
          <Bar dataKey="expense" fill="#f44336" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BarChartMonthly;
