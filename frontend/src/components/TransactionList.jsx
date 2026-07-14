import TransactionItem from "./TransactionItem";

const TransactionList = ({ transactions, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      <h2 className="text-base font-semibold text-gray-800 mb-2">Transactions</h2>

      {transactions.length === 0 ? (
        <p className="text-sm text-gray-500 py-6 text-center">
          No transactions yet. Add your first one above.
        </p>
      ) : (
        <div className="divide-y divide-gray-100">
          {transactions.map((t) => (
            <TransactionItem key={t._id} transaction={t} onEdit={onEdit} onDelete={onDelete} />
          ))}
        </div>
      )}
    </div>
  );
};

export default TransactionList;
