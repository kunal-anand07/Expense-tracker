import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import SummaryCard from "../components/SummaryCard";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";

const Dashboard = () => {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({ totalIncome: 0, totalExpense: 0, balance: 0 });
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchData = async () => {
    try {
      setLoading(true);
      const [txRes, summaryRes] = await Promise.all([
        api.get("/transactions"),
        api.get("/transactions/summary"),
      ]);
      setTransactions(txRes.data);
      setSummary(summaryRes.data);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAddOrUpdate = async (formData) => {
    if (editingTransaction) {
      await api.put(`/transactions/${editingTransaction._id}`, formData);
      setEditingTransaction(null);
    } else {
      await api.post("/transactions", formData);
    }
    await fetchData();
  };

  const handleEdit = (transaction) => {
    setEditingTransaction(transaction);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => setEditingTransaction(null);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this transaction?")) return;
    try {
      await api.delete(`/transactions/${id}`);
      if (editingTransaction && editingTransaction._id === id) {
        setEditingTransaction(null);
      }
      await fetchData();
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to delete transaction");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {error && (
          <div className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-4 py-3">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <SummaryCard title="Total Income" amount={summary.totalIncome} variant="income" />
          <SummaryCard title="Total Expense" amount={summary.totalExpense} variant="expense" />
          <SummaryCard title="Current Balance" amount={summary.balance} variant="balance" />
        </div>

        <TransactionForm
          onSubmit={handleAddOrUpdate}
          editingTransaction={editingTransaction}
          onCancelEdit={handleCancelEdit}
        />

        {loading ? (
          <div className="text-center text-sm text-gray-500 py-8">Loading transactions...</div>
        ) : (
          <TransactionList
            transactions={transactions}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </main>
    </div>
  );
};

export default Dashboard;
