// src/components/Charts/LineChartBalance.jsx
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import dayjs from "dayjs";

const LineChartBalance = ({ transactions }) => {
  let balance = 0;
  const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));
  const balanceData = sorted.map((tx) => {
    if (tx.type === "income") balance += tx.amount;
    else if (tx.type === "expense") balance -= tx.amount;
    return {
      date: dayjs(tx.date).format("DD MMM"),
      balance,
    };
  });

  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <h2 className="text-lg font-bold mb-3">📈 Cumulative Balance Over Time</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={balanceData}>
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="balance" stroke="#3f51b5" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default LineChartBalance;
