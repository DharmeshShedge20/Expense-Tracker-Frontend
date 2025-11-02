import ChartSection from "../ChartSection";
import SummaryCards from "../SummaryCards";
import TransactionForm from "../TransactionForm";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TransactionList } from "../TransactionList";
import { Button } from "./button";
import { useEffect, useState } from "react";
import { getTransactions } from "@/services/userService";

// types/api.ts
export type Transaction = {
  _id: string;
  type: "income" | "expense";
  amount: number;
  description: string;
  category: string;
  date: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
};

export type DashboardStats = {
  transactions: Transaction[];
  totalIncome: number;
  totalExpense: number;
  balance: number;
};

export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: {
    statusCode: number;
    data: T;
    message: string;
    success: boolean;
  };
};

export default function Dashboard() {
  const [open, setOpen] = useState<boolean>(false);
  const [data, setData] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await getTransactions();
      if (response?.data?.data) {
        setData(response.data.data);
      }
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="w-10 h-10 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex flex-col justify-center items-center h-screen text-gray-600">
        <p>No data available.</p>
        <Button onClick={fetchDashboardData} className="mt-3">Retry</Button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6 mt-5">
      <h1 className="text-3xl font-bold text-center text-primary mb-6">Expense Tracker Dashboard</h1>

      {/* cards*/}
      <SummaryCards data={data} />

      {/* Form */}
      <Button onClick={() => setOpen(true)}>+ Add Transaction</Button>

      <Tabs defaultValue="Transactions">
        <TabsList>
          <TabsTrigger value="Transactions">Transactions</TabsTrigger>
          <TabsTrigger value="Overview">Overview</TabsTrigger>
        </TabsList>

        <TabsContent value="Transactions">
          <TransactionList data={data.transactions} onRefresh={fetchDashboardData} />
        </TabsContent>

        <TabsContent value="Overview">
          <ChartSection data={data} />
        </TabsContent>
      </Tabs>

      <TransactionForm
        visible={open}
        onClose={() => setOpen(false)}
        onRefresh={fetchDashboardData}
      />
    </div>
  );
}
