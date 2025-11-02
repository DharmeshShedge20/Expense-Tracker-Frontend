import {Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow} from "@/components/ui/table"
import { Edit, Trash2, Funnel } from "lucide-react"
import { Button } from "@/components/ui/button"
import TransactionForm from "./TransactionForm"
import { useMemo, useState } from "react"
import { deleteTransaction } from "@/services/userService"
import { toast } from "sonner"

interface Transaction {
  _id: string
  type: "income" | "expense"
  amount: number
  description: string
  category: string
  date: string
}

interface TransactionListProps {
  data: Transaction[]
  onRefresh: () => void
}

export function TransactionList({ data, onRefresh }: TransactionListProps) {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState<Transaction | null>(null)
  const [filterOpen, setFilterOpen] = useState(false)
  const [tempFilter, setTempFilter] = useState({ category: "all", fromDate: "", toDate: "" })
  const [appliedFilter, setAppliedFilter] = useState({ category: "all", fromDate: "", toDate: "" })

  const categories = useMemo(() => ["all", ...Array.from(new Set(data.map(t => t.category)))], [data])

  const handleEdit = (item: Transaction) => { setSelected(item); setOpen(true) }

  const handleDelete = async (item: Transaction) => {
    const deleted = await deleteTransaction(item._id)
    deleted ? toast.success("Transaction deleted successfully") : toast.error("Failed to delete transaction")
    if (deleted) onRefresh()
  }

  const filteredData = useMemo(() => {
    const { category, fromDate, toDate } = appliedFilter
    if ((category === "all" || !category) && !fromDate && !toDate) return data
    const from = fromDate ? new Date(fromDate + "T00:00:00") : null
    const to = toDate ? new Date(toDate + "T23:59:59.999") : null
    return data.filter(t => {
      const txDate = new Date(t.date)
      if (category !== "all" && t.category !== category) return false
      if (from && txDate < from) return false
      if (to && txDate > to) return false
      return true
    })
  }, [data, appliedFilter])

  const openFilterDialog = () => { setTempFilter({ ...appliedFilter }); setFilterOpen(true) }
  const handleApplyFilters = () => { setAppliedFilter({ ...tempFilter }); setFilterOpen(false) }
  const handleCancelFilters = () => { setTempFilter({ ...appliedFilter }); setFilterOpen(false) }
  const handleClearFilters = () => setTempFilter({ category: "all", fromDate: "", toDate: "" })

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        {(appliedFilter.category !== "all" || appliedFilter.fromDate || appliedFilter.toDate) && (
          <div className="text-sm text-gray-600">Filters active</div>
        )}
        <Button variant="outline" size="sm" onClick={openFilterDialog} className="flex items-center gap-2">
          <Funnel className="h-4 w-4" /> Filter
        </Button>
      </div>

      <Table className="border rounded-md">
        <TableCaption>Your recent transactions.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Type</TableHead>
            <TableHead>Description</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredData.length > 0 ? filteredData.map(t => (
            <TableRow key={t._id}>
              <TableCell className={t.type === "income" ? "text-green-600 font-medium" : "text-red-600 font-medium"}>{t.type}</TableCell>
              <TableCell>{t.description}</TableCell>
              <TableCell>{t.category}</TableCell>
              <TableCell>{new Date(t.date).toLocaleDateString()}</TableCell>
              <TableCell>₹{t.amount}</TableCell>
              <TableCell>
                <div className="flex gap-2 justify-center">
                  <Button size="icon" className="bg-blue-500 p-2" onClick={() => handleEdit(t)}>
                    <Edit className="h-4 w-4 text-white" />
                  </Button>
                  <Button size="icon" className="bg-red-500 p-2" onClick={() => handleDelete(t)}>
                    <Trash2 className="h-4 w-4 text-white" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          )) : (
            <TableRow>
              <TableCell colSpan={6} className="text-center text-gray-500 py-4">
                No transactions found
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      <TransactionForm visible={open} onRefresh={onRefresh} onClose={() => setOpen(false)} data={selected} />

      {filterOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center"
        >
          <div className="absolute inset-0 bg-black/40 dark:bg-black/60" onClick={handleCancelFilters}/>
          <div className="relative z-10 w-full max-w-md bg-background text-foreground rounded-lg shadow-lg p-6 border border-border">
            <h3 className="text-lg font-medium mb-4">Filter Transactions</h3>

            <div className="space-y-4">
              {/* Category */}
              <div>
                <label className="block text-sm font-medium mb-1">Category</label>
                <select value={tempFilter.category}
                  onChange={(e) => setTempFilter((s) => ({ ...s, category: e.target.value }))}
                  className="w-full border border-input bg-background text-foreground rounded px-3 py-2 focus:ring-2 focus:ring-ring"
                >
                  {categories.map((c) => (
                    <option  className="bg-background text-foreground" key={c}  value={c}>
                      {c === "all" ? "All categories" : c}
                    </option>
                  ))}
                </select>
              </div>

              {/* From date */}
              <div>
                <label className="block text-sm font-medium mb-1">From</label>
                <input className="w-full border border-input bg-background text-foreground rounded px-3 py-2 focus:ring-2 focus:ring-ring"
                  type="date"
                  value={tempFilter.fromDate}
                  onChange={(e) =>
                    setTempFilter((s) => ({ ...s, fromDate: e.target.value }))
                  }/>
              </div>

              {/* To date */}
              <div>
                <label className="block text-sm font-medium mb-1">To</label>
                <input className="w-full border border-input bg-background text-foreground rounded px-3 py-2 focus:ring-2 focus:ring-ring"
                  type="date"
                  value={tempFilter.toDate}
                  onChange={(e) =>
                    setTempFilter((s) => ({ ...s, toDate: e.target.value }))
                  }
                />
              </div>

              {/* Actions */}
              <div className="flex justify-between items-center pt-2">
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" onClick={handleCancelFilters}>Cancel</Button>
                  <Button variant="outline" size="sm" onClick={handleClearFilters}>Clear</Button>
                </div>
                <Button size="sm" onClick={handleApplyFilters}>Apply</Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
