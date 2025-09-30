import { useEffect, useState } from "react";
import api from "../lib/axios";
import { toast } from "react-hot-toast";
import HeaderP from "../components/HeaderP";
import FooterP from "../components/FooterP";

const TransactionListPage = () => {
  const [transactions, setTransactions] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editDescription, setEditDescription] = useState("");
  const [editAmount, setEditAmount] = useState("");

  // Fetch all transactions
  const fetchTransactions = async () => {
    try {
    
     const res = await api.get("/transactions");


      setTransactions(res.data);
    } catch (error) {
      console.error("Error fetching transactions:", error);
      toast.error("Failed to load transactions");
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  // Delete transaction
  const handleDelete = async (id) => {
    try {
      await api.delete(`/transactions/${id}`);

      toast.success("Transaction deleted");
      setTransactions(transactions.filter((t) => t._id !== id));
      setEditingId(null); // reset editing if deleted row was being edited

    } catch (error) {
      console.error("Delete error:", error);
      toast.error("Failed to delete transaction");
    }
  };

  // Start editing
  const handleEdit = (transaction) => {
    setEditingId(transaction._id);
    setEditDescription(transaction.description);
    setEditAmount(transaction.total_amount);
  };

  // Save update
  const handleUpdate = async (id) => {
    try {
    const res = await api.put(`/transactions/${id}`, {
  description: editDescription,
  total_amount: parseFloat(editAmount),
});

toast.success("Transaction updated");
setTransactions(
  transactions.map((t) =>
    t._id === id ? res.data : t
  )
);

      setEditingId(null);
    } catch (error) {
      console.error("Update error:", error);
      toast.error("Failed to update transaction");
    }
  };

  return (
    <div className="min-h-screen bg-base-200">
      <HeaderP />
      <div className="container mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-6">Transactions</h2>

        <div className="card bg-base-100">
          <div className="card-body">
            {transactions.length === 0 ? (
              <p>No transactions found.</p>
            ) : (
              <table className="table w-full text-center">
  <thead className="bg-blue-100">
    <tr>
      <th className="font-bold text-lg">Description</th>
      <th className="font-bold text-lg">Amount</th>
      <th className="font-bold text-lg">Actions</th>
    </tr>
  </thead>
  <tbody>
    {transactions.map((t) => (
      <tr key={t._id}>
        <td>
          {editingId === t._id ? (
            <input
  type="text"
  className="input input-bordered w-full text-center"
  value={editDescription}
  onKeyDown={(e) => {
    // Allow only letters, space, backspace, tab
    if (!/^[a-zA-Z ]$/.test(e.key) && e.key !== "Backspace" && e.key !== "Tab") {
      e.preventDefault();
    }
  }}
  onChange={(e) => setEditDescription(e.target.value)}
/>

          ) : (
            t.description
          )}
        </td>
        <td>
          {editingId === t._id ? (
       <input
  type="number"
  className="input input-bordered w-full text-center"
  min={0}
  value={editAmount}
  onKeyDown={(e) => {
    if (e.key === "-" || e.key === "e") e.preventDefault();
  }}
  onChange={(e) => setEditAmount(e.target.value)}
/>

          ) : (
            Number(t.total_amount)
          )}
        </td>
        <td className="flex justify-center gap-2">
          {editingId === t._id ? (
            <button
              onClick={() => handleUpdate(t._id)}
              className="btn btn-success btn-sm"
            >
              Save
            </button>
          ) : (
            <button
              onClick={() => handleEdit(t)}
              className="btn btn-success/40 btn-sm bg-lime-400"
            >
              Edit
            </button>
          )}
          <button
            onClick={() => handleDelete(t._id)}
            className="btn btn-error btn-sm"
          >
            Delete
          </button>
        </td>
      </tr>
    ))}
  </tbody>
</table>


            )}
          </div>
        </div>
      </div>
     
    </div>
  );
};

export default TransactionListPage;
