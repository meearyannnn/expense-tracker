// BalanceCard.jsx
const BalanceCard = ({ income, expense, balance }) => {
  return (
    <div className="bg-white/40 rounded-xl backdrop-blur-md p-6 shadow-md space-y-4">
      <h2 className="text-2xl font-semibold text-indigo-800">Your Balance</h2>
      <p className="text-4xl font-bold text-green-600">₹{balance}</p>
      <div className="flex justify-between px-4 text-sm mt-2">
        <div className="bg-green-100/40 rounded-lg px-3 py-1 shadow-inner">
          <span className="text-green-800 font-medium">Income: ₹{income}</span>
        </div>
        <div className="bg-red-100/40 rounded-lg px-3 py-1 shadow-inner">
          <span className="text-red-700 font-medium">Expense: ₹{expense}</span>
        </div>
      </div>
    </div>
  );
};

export default BalanceCard;
