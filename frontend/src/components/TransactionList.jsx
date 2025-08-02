const TransactionList = ({ transactions, onDelete }) => {
  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-800 mb-2">📋 Transactions</h3>
      <ul className="space-y-2 max-h-72 overflow-y-auto pr-1">
        {transactions.map((tx) => (
          <li
            key={tx.id}
            className="flex justify-between items-center bg-gray-100 p-3 rounded-md border"
          >
            <span>
              <strong>{tx.title}</strong> – ₹{tx.amount}{' '}
              <span className="text-sm text-gray-500">({tx.type})</span>
            </span>
            <button
              onClick={() => onDelete(tx.id)}
              className="text-red-500 hover:text-red-700 text-xl"
            >
              &times;
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TransactionList;
