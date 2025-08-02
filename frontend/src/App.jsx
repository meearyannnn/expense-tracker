import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import AddTransaction from './components/AddTransaction';
import BalanceCard from './components/BalanceCard';
import TransactionList from './components/TransactionList';
import PieChartCategory from "./components/Charts/PieChartCategory";
import BarChartMonthly from "./components/Charts/BarChartMonthly";
import LineChartBalance from "./components/Charts/LineChartBalance";
import ExportCSV from './components/ExportCSV';
import ExportPDF from './components/ExportPDF';

const App = () => {
  const [transactions, setTransactions] = useState([]);
  const [confettiShown, setConfettiShown] = useState(false);

  const handleAdd = (tx) => {
    setTransactions((prev) => [tx, ...prev]);
  };

  const handleDelete = (id) => {
    setTransactions((prev) => prev.filter((tx) => tx.id !== id));
  };

  const income = transactions
    .filter((tx) => tx.type === 'income')
    .reduce((acc, tx) => acc + Number(tx.amount), 0);

  const expense = transactions
    .filter((tx) => tx.type === 'expense')
    .reduce((acc, tx) => acc + Number(tx.amount), 0);

  const balance = income - expense;

  useEffect(() => {
    if (balance >= 5000 && !confettiShown) {
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
      });
      setConfettiShown(true);
    }
    if (balance < 5000 && confettiShown) {
      setConfettiShown(false);
    }
  }, [balance, confettiShown]);

  return (
    <div className="min-h-screen bg-gradient-to-tr from-[#e0eafc] to-[#cfdef3] p-6">
      <div className="max-w-3xl mx-auto bg-white/30 backdrop-blur-xl border border-white/40 rounded-3xl shadow-2xl p-8 space-y-8">
        <h1 className="text-4xl font-extrabold text-indigo-800 text-center drop-shadow-sm">
          💸 Expense Tracker
        </h1>

        <BalanceCard income={income} expense={expense} balance={balance} />
        <AddTransaction onAdd={handleAdd} />
        <TransactionList transactions={transactions} onDelete={handleDelete} />

        <div className="grid gap-6 md:grid-cols-2">
          <div className="bg-white/40 rounded-xl backdrop-blur-md p-4 shadow-md">
            <PieChartCategory transactions={transactions} />
          </div>

          <div className="bg-white/40 rounded-xl backdrop-blur-md p-4 shadow-md">
            <BarChartMonthly transactions={transactions} />
          </div>
        </div>

        <div className="bg-white/40 rounded-xl backdrop-blur-md p-4 shadow-md">
          <LineChartBalance transactions={transactions} />
        </div>

        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <ExportCSV transactions={transactions} />
          <ExportPDF />
        </div>
      </div>
    </div>
  );
};

export default App;
