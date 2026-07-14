const TransactionItem = ({ transaction, onEdit, onDelete }) => {
  const isIncome = transaction.type === "income";

  const formattedDate = new Date(transaction.date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="flex items-center justify-between gap-3 py-3 px-1 border-b border-gray-100 last:border-b-0">
      <div className="flex items-center gap-3 min-w-0">
        <div
          className={`w-9 h-9 shrink-0 rounded-full flex items-center justify-center text-sm font-semibold ${
            isIncome ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"
          }`}
        >
          {isIncome ? "+" : "-"}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium text-gray-800 truncate">{transaction.category}</p>
          <p className="text-xs text-gray-500 truncate">
            {transaction.description ? `${transaction.description} • ` : ""}
            {formattedDate}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <span
          className={`text-sm font-semibold ${isIncome ? "text-green-600" : "text-red-600"}`}
        >
          {isIncome ? "+" : "-"}₹{Number(transaction.amount).toLocaleString("en-IN")}
        </span>
        <button
          onClick={() => onEdit(transaction)}
          className="text-xs font-medium text-primary-600 hover:text-primary-700"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(transaction._id)}
          className="text-xs font-medium text-red-500 hover:text-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TransactionItem;
