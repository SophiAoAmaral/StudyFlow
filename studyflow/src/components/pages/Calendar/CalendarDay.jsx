import React from 'react'
import { CalendarEvent } from "./CalendarEvent";

export const CalendarDay = ({ date,  currentMonth, selectedDate, onSelectDate, tasks = []}) => {
    const isCurrentMonth = date.getMonth() === currentMonth;
    const isToday = date.toDateString() === new Date().toDateString();
    const isSelected =  date.toDateString() === selectedDate?.toDateString();
  return (
     <button
      type="button"
      onClick={() => onSelectDate(date)}
      disabled={!isCurrentMonth}
      aria-pressed={isSelected}
      className={`min-h-16 md:min-h-28 p-2 border-r border-b
        border-gray-200 flex flex-col items-start
        transition-colors cursor-pointer min-w-0
        disabled:cursor-default ${
          isSelected
            ? "bg-indigo-50"
            : isCurrentMonth
              ? "bg-white hover:bg-gray-50"
              : "bg-gray-50"
        }`}
    >

      <span
        className={`flex items-center justify-center
          w-7 h-7 rounded-full text-sm ${
            isToday
              ? "bg-primary text-white"
              : isSelected
                ? "text-primary font-bold"
                : isCurrentMonth
                  ? "text-gray-700"
                  : "text-gray-300"
          }`}
      >
        {date.getDate()}
      </span>
      <div className="flex flex-col gap-1 mt-2 w-full min-w-0">

  {tasks.slice(0, 2).map((task) => (
    <CalendarEvent
      key={task.id}
      task={task}
    />
  ))}

  {tasks.length > 2 && (
    <span className="text-[10px] text-gray-500">
      +{tasks.length - 2} tarefas
    </span>
  )}

</div>
    </button>
  )
}
