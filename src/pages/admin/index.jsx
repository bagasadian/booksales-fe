import { useEffect, useState } from "react";
import { getBooks } from "../../_services/books";
import { getTransactions } from "../../_services/transactions";

const StatCard = ({ title, value, icon }) => (
  <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-6">
    <div className="flex items-center">
      <div className="p-3 bg-indigo-600 rounded-full text-white">
        {icon}
      </div>
      <div className="ml-4">
        <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">
          {title}
        </p>
        <p className="text-gray-900 dark:text-white text-2xl font-bold">
          {value}
        </p>
      </div>
    </div>
  </div>
);

export default function Dashboard() {
  const [bookCount, setBookCount] = useState(0);
  const [transactionCount, setTransactionCount] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [totalTransactionAmount, setTotalTransactionAmount] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const booksData = await getBooks();
        setBookCount(booksData.data?.length || 0);

        const transactionsData = await getTransactions();
        const transactions = transactionsData.data || [];
        setTransactionCount(transactions.length);

        // Hitung total nominal (total_price)
        const totalAmount = transactions.reduce(
          (acc, curr) => acc + parseFloat(curr.total_price || 0),
          0
        );

        setTotalRevenue(totalAmount);
        setTotalTransactionAmount(totalAmount);

      } catch (error) {
        console.error("Gagal memuat data dashboard:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <>
      <div className="p-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
          Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Books"
            value={bookCount}
            icon={
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 6.253v11.494m-9-5.747h18"
                ></path>
              </svg>
            }
          />

          <StatCard
            title="Total Transactions"
            value={transactionCount}
            icon={
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 4h16M4 8h16M4 12h16M4 16h16"
                ></path>
              </svg>
            }
          />

          <StatCard
            title="Total Revenue"
            value={`Rp ${totalRevenue.toLocaleString("id-ID")}`}
            icon={
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2zm0 0V6m0 8v2m6-4h2M6 12H4m12.293-5.293l1.414-1.414M5.293 17.707l1.414-1.414m10.586 0l-1.414 1.414M6.707 6.707l-1.414 1.414"
                ></path>
              </svg>
            }
          />

          <StatCard
            title="Total Transaction Amount"
            value={`Rp ${totalTransactionAmount.toLocaleString("id-ID")}`}
            icon={
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 10h18M3 14h18m-9 7a7 7 0 100-14 7 7 0 000 14z"
                ></path>
              </svg>
            }
          />
        </div>
      </div>
    </>
  );
}
