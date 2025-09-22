"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

export type CalendarProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'onSelect'> & {
  mode?: "single" | "multiple" | "range"
  selected?: Date | Date[] | { from?: Date; to?: Date }
  onSelect?: (date?: Date) => void
  disabled?: { from?: Date; to?: Date } | Date[]
  initialFocus?: boolean
  showOutsideDays?: boolean
}

function Calendar({
  className,
  ...props
}: CalendarProps) {
  // Simple calendar implementation instead of using react-day-picker
  const [currentMonth, setCurrentMonth] = React.useState(new Date())
  const [selectedDate, setSelectedDate] = React.useState<Date | undefined>(undefined)
  
  React.useEffect(() => {
    if (props.selected && props.selected instanceof Date) {
      setSelectedDate(props.selected)
    }
  }, [props.selected])
  
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ]
  
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
  
  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate()
  }
  
  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay()
  }
  
  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))
  }
  
  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))
  }
  
  const handleDateClick = (day: number) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)
    setSelectedDate(date)
    if (props.onSelect) {
      props.onSelect(date)
    }
  }
  
  const renderDays = () => {
    const daysInMonth = getDaysInMonth(currentMonth.getFullYear(), currentMonth.getMonth())
    const firstDayOfMonth = getFirstDayOfMonth(currentMonth.getFullYear(), currentMonth.getMonth())
    const days = []
    
    // Add empty cells for days before the first day of month
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<div key={`empty-${i}`} className="h-9 w-9"></div>)
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)
      const isSelected = selectedDate && 
        date.getDate() === selectedDate.getDate() && 
        date.getMonth() === selectedDate.getMonth() && 
        date.getFullYear() === selectedDate.getFullYear()
      
      days.push(
        <button 
          key={day} 
          className={cn(
            "h-9 w-9 p-0 font-normal rounded-md",
            isSelected ? "bg-[#5BB98D] text-white" : "hover:bg-gray-100"
          )}
          onClick={() => handleDateClick(day)}
          aria-label={`${day} ${monthNames[currentMonth.getMonth()]} ${currentMonth.getFullYear()}`}
          title={`${day} ${monthNames[currentMonth.getMonth()]} ${currentMonth.getFullYear()}`}
        >
          {day}
        </button>
      )
    }
    
    return days
  }
  
  return (
    <div className={cn("p-3", className)}>
      <div className="flex justify-center pt-1 relative items-center">
        <button 
          onClick={handlePrevMonth}
          className={cn(
            buttonVariants({ variant: "outline" }),
            "absolute left-1 h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100"
          )}
          aria-label="الشهر السابق"
          title="الشهر السابق"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <div className="text-sm font-medium">
          {`${monthNames[currentMonth.getMonth()]} ${currentMonth.getFullYear()}`}
        </div>
        <button 
          onClick={handleNextMonth}
          className={cn(
            buttonVariants({ variant: "outline" }),
            "absolute right-1 h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100"
          )}
          aria-label="الشهر التالي"
          title="الشهر التالي"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
      
      <div className="grid grid-cols-7 mt-4">
        {dayNames.map(day => (
          <div key={day} className="text-center text-muted-foreground text-[0.8rem] font-normal">
            {day}
          </div>
        ))}
      </div>
      
      <div className="grid grid-cols-7 gap-1 mt-2">
        {renderDays()}
      </div>
    </div>
  )
}
Calendar.displayName = "Calendar"

export { Calendar }
