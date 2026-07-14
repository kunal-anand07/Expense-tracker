const variantStyles = {
  income: {
    bg: "bg-green-50",
    text: "text-green-700",
    border: "border-green-100",
  },
  expense: {
    bg: "bg-red-50",
    text: "text-red-700",
    border: "border-red-100",
  },
  balance: {
    bg: "bg-indigo-50",
    text: "text-indigo-700",
    border: "border-indigo-100",
  },
};

const SummaryCard = ({ title, amount, variant }) => {
  const styles = variantStyles[variant] || variantStyles.balance;

  return (
    <div className={`rounded-2xl border ${styles.border} ${styles.bg} p-5 shadow-sm`}>
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <p className={`mt-2 text-2xl font-bold ${styles.text}`}>
        ₹{Number(amount).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
      </p>
    </div>
  );
};

export default SummaryCard;
