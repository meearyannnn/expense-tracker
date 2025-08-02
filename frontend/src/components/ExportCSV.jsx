import { CSVLink } from "react-csv";

const ExportCSV = ({ transactions }) => {
  const headers = [
    { label: "Title", key: "title" },
    { label: "Amount", key: "amount" },
    { label: "Type", key: "type" },
    { label: "Category", key: "category" },
    { label: "Date", key: "createdAt" },
  ];

  const csvReport = {
    filename: "Expense_Report.csv",
    headers: headers,
    data: transactions,
  };

  return (
    <CSVLink {...csvReport}>
      <button className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 mt-4">
        Export CSV
      </button>
    </CSVLink>
  );
};

export default ExportCSV;
