import { useState, useEffect } from "react"
import { Switch } from "@/components/ui/switch"
import { Moon, Sun } from "lucide-react"
import Dashboard from "./components/ui/Dashboard"
import { Toaster } from "sonner"

function App() {
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [isDark])

  return (
    <div className="relative min-h-screen bg-background text-foreground transition-colors duration-300">
      <div className="absolute top-4 right-4 flex items-center gap-3">
        {isDark ? (
          <Sun className="h-5 w-5 text-yellow-400" />
        ) : (
          <Moon className="h-5 w-5 text-blue-500" />
        )}
        <Switch checked={isDark} onCheckedChange={setIsDark} className="cursor-pointer" />
      </div>

      <Dashboard />

      <Toaster position="top-right" richColors closeButton />
    </div>
  )
}

export default App
