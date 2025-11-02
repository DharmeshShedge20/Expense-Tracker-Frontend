import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const COLORS = ["#16a34a", "#dc2626"];

interface DashboardStats {
  totalIncome: number;
  totalExpense: number;
}

interface ChartSectionProps {
  data?: DashboardStats | null;
}

export default function ChartSection({ data }: ChartSectionProps) {
  const chartData = [
    { name: "Income", value: data?.totalIncome ?? 0 },
    { name: "Expense", value: data?.totalExpense ?? 0 },
  ];

  return (
    <Card className="shadow-md border">
      <CardHeader>
        <CardTitle>Income vs Expense</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                outerRadius={100}
                label
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
