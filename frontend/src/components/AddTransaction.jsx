import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

const AddTransaction = ({ onAdd }) => {
  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("General");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!desc || !amount) return;

    const newTx = {
      id: uuidv4(),
      desc,
      amount,
      type,
      category,
      date: new Date().toISOString(),
    };

    onAdd(newTx);
    setDesc("");
    setAmount("");
    setType("expense");
    setCategory("General");
  };

  const handleVoiceInput = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Your browser does not support Speech Recognition.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.start();

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      console.log("Voice Input:", transcript);

      // Example: "Add 300 for groceries"
      const match = transcript.match(/(\d+).*(?:for|on)\s(.+)/i);
      if (match) {
        setAmount(match[1]);
        setDesc(match[2]);
      }
    };

    recognition.onerror = (e) => {
      alert("Voice input failed. Try again.");
      console.error("Speech error:", e);
    };
  };

  return (
    <div className="bg-white/30 backdrop-blur-md shadow-lg rounded-xl p-6 space-y-4">
      <h2 className="text-xl font-semibold text-indigo-700 text-center">Add Transaction</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white/70"
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white/70"
        />
        <div className="flex justify-between items-center">
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white/70"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white/70"
          >
            <option value="General">General</option>
            <option value="Food">🍔 Food</option>
            <option value="Bills">💡 Bills</option>
            <option value="Transport">🚗 Transport</option>
            <option value="Shopping">🛍️ Shopping</option>
            <option value="Salary">💰 Salary</option>
          </select>
        </div>
        <div className="flex justify-between">
          <button
            type="submit"
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            Add
          </button>
          <button
            type="button"
            onClick={handleVoiceInput}
            className="bg-pink-500 text-white px-4 py-2 rounded-lg hover:bg-pink-600 transition"
          >
            🎤 Voice Input
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddTransaction;
