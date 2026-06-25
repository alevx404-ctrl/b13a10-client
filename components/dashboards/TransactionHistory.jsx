import React, { useEffect, useState } from "react";
import API from "@/utils/api";
import { toast } from "react-hot-toast";

export default function TransactionHistory() {
  const [txs, setTxs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await API.get("/payments/my-history");
        // Fallback to res.data.history or empty array if structure differs
        const dataArray = Array.isArray(res.data) 
          ? res.data 
          : (res.data.history || []);
        setTxs(dataArray);
      } catch (err) {
        console.error("Payment history catch error:", err);
        setTxs([]); // Fallback to empty state
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  if (loading) return <div className="text-center py-12 text-slate-400 font-medium animate-pulse">Syncing transactions...</div>;

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-5">
      <h2 className="text-xl font-bold text-slate-900 tracking-tight mb-4">Transaction History</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
              <th className="py-3 px-4">Transaction ID</th>
              <th className="py-3 px-4">Ticket Title</th>
              <th className="py-3 px-4">Amount</th>
              <th className="py-3 px-4">Payment Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
            {txs.length === 0 ? (
              <tr><td colSpan="4" className="text-center py-8 text-slate-400">No transactions recorded.</td></tr>
            ) : (
              txs.map((tx) => (
                <tr key={tx._id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-3 px-4 text-xs font-mono text-blue-600">{tx.transactionId}</td>
                  <td className="py-3 px-4">{tx.ticketId?.title || "Archived Route"}</td>
                  <td className="py-3 px-4 font-bold text-slate-900">৳{tx.amount}</td>
                  <td className="py-3 px-4 text-xs text-slate-400">{new Date(tx.createdAt).toLocaleDateString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}