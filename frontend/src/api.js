const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

// Add transaction
export const addTransaction = async (data) => {
  const res = await fetch(`${API_BASE_URL}/api/transactions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

// Get transactions
export const getTransactions = async () => {
  const res = await fetch(`${API_BASE_URL}/api/transactions`);
  return res.json();
};
