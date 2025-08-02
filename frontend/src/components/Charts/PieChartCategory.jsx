// src/components/Charts/PieChartCategory.jsx
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff7f50", "#00c49f"];

const PieChartCategory = ({ transactions }) => {
  const expenseData = transactions
    .filter((tx) => tx.type === "expense")
    .reduce((acc, curr) => {
      const category = curr.category || "Other";
      const existing = acc.find((item) => item.name === category);
      if (existing) {
        existing.value += curr.amount;
      } else {
        acc.push({ name: category, value: curr.amount });
      }
      return acc;
    }, []);

  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <h2 className="text-lg font-bold mb-3">🧁 Expenses by Category</h2>
      <PieChart width={350} height={250}>
        <Pie
          data={expenseData}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ name, percent }) =>
            `${name}: ${(percent * 100).toFixed(0)}%`
          }
          outerRadius={80}
          dataKey="value"
        >
          {expenseData.map((_, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
};

export default PieChartCategory;
