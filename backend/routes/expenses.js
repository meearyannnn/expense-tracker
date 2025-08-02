const express = require("express");
const fs = require("fs");
const router = express.Router();
const filePath = "./data/expenses.json";

// Helper to read/write file
const readExpenses = () => JSON.parse(fs.readFileSync(filePath));
const writeExpenses = (data) => fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

// GET all expenses
router.get("/", (req, res) => {
  const expenses = readExpenses();
  res.json(expenses);
});

// POST new expense
router.post("/", (req, res) => {
  const expenses = readExpenses();
  const newExpense = { id: Date.now(), ...req.body };
  expenses.push(newExpense);
  writeExpenses(expenses);
  res.status(201).json(newExpense);
});

// DELETE expense
router.delete("/:id", (req, res) => {
  const expenses = readExpenses();
  const updated = expenses.filter(e => e.id != req.params.id);
  writeExpenses(updated);
  res.json({ success: true });
});

module.exports = router;