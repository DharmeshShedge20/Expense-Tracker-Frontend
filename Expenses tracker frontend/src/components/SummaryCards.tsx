import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"


interface SummaryCardsProps {
  data?: any
}
export default function SummaryCards({data}:SummaryCardsProps) {
  const totalIncome = data?.totalIncome ?? 0;
  const totalExpense = data?.totalExpense ?? 0;
  const balance = data?.balance ?? 0;
  const cards = [
    { title: "Total Income", amount: totalIncome, color: "text-green-600" },
    { title: "Total Expense", amount: totalExpense, color: "text-red-600" },
    { title: "Balance", amount: balance, color: "text-blue-600" },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {cards.map((c) => (
        <Card key={c.title} className="shadow-md border">
          <CardHeader>
            <CardTitle className="text-lg">{c.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className={`text-2xl font-semibold ${c.color}`}>₹{c.amount}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
