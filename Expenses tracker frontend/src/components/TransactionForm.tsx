import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectItem, SelectTrigger, SelectValue, SelectContent } from "@/components/ui/select"
import { addTransaction, updateTransaction } from "@/services/userService"
import { toast } from "sonner"

type TransactionFormData = {
  type: string
  amount: number
  description: string
  category: string
  date: string
}

interface TransactionFormProps {
  visible: boolean
  onClose: () => void
  onRefresh: () => void;
  data?: any
}

export default function TransactionForm({ visible, onRefresh, onClose, data }: TransactionFormProps) {
  
  const {register, handleSubmit, setValue, reset, watch, formState: { errors, isDirty }} = useForm<TransactionFormData>()

  const type = watch("type")

  const categories: any = {
    income: ["Salary", "Freelance", "Investment", "Gift", "Bonus", "Other"],
    expense: ["Food", "Transport", "Rent", "Shopping", "Health", "Entertainment", "Bills", "Other"],
  }

  useEffect(() => {
    if (data) {
      reset({
        type: data.type || "",
        amount: data.amount || 0,
        description: data.description || "",
        category: data.category || "",
        date: data.date ? data.date.split("T")[0] : "",
      })
    } else {
      reset({
        type: "",
        amount: 0,
        description: "",
        category: "",
        date: "",
      })
    }
  }, [data, reset])

  const onSubmit = async (formData: TransactionFormData) => {
    try {
      if (data?._id) {
        await updateTransaction(data._id, formData)
        toast.success("Transaction updated successfully")
      } else {
        await addTransaction(formData)
        toast.success("Transaction added successfully")
      }
      onRefresh();
      onClose();
      reset();
    } catch (error) {
       toast.success("Error saving transaction:")
    }
  }

  return (
    <Dialog open={visible} onOpenChange={onClose}>
      <DialogContent className="max-w-lg p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <h2 className="text-xl font-semibold text-center mb-2">
            {data?._id ? "Edit Transaction" : "Add Transaction"}
          </h2>

          {/* Type */}
          <div className="flex flex-col gap-2">
            <Label>Type</Label>
            <Select onValueChange={(v) => setValue("type", v)} value={type}>
              <SelectTrigger>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="income">Income</SelectItem>
                <SelectItem value="expense">Expense</SelectItem>
              </SelectContent>
            </Select>
            {errors.type && <p className="text-red-500 text-sm">Type is required</p>}
          </div>

          {/* Fields */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Label>Amount</Label>
              <Input type="number" {...register("amount", { required: true, min: 1 })} />
              {errors.amount && <p className="text-red-500 text-sm">Enter a valid amount</p>}
            </div>

            <div className="flex flex-col gap-2">
              <Label>Description</Label>
              <Input {...register("description", { required: true })} />
              {errors.description && <p className="text-red-500 text-sm">Description is required</p>}
            </div>

            <div className="flex flex-col gap-2">
              <Label>Category</Label>
              <Select
                onValueChange={(v) => setValue("category", v)}
                value={watch("category")}
                disabled={!type}
              >
                <SelectTrigger>
                  <SelectValue placeholder={type ? "Select category" : "Select type first"} />
                </SelectTrigger>
                <SelectContent>
                  {type &&
                    categories[type].map((cat: any) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
              {errors.category && <p className="text-red-500 text-sm">Category is required</p>}
            </div>

            <div className="flex flex-col gap-2">
              <Label>Date</Label>
              <Input type="date" {...register("date", { required: true })} />
              {errors.date && <p className="text-red-500 text-sm">Date is required</p>}
            </div>
          </div>

          <Button type="submit" disabled={!isDirty} className="mt-2 w-full">
            {data?._id ? "Update Transaction" : "Add Transaction"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
