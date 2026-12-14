import React from 'react'

export const CalendarEvent = ({task}) => {
    const color = task.subjects?.color || "#6366f1";
    const isCompleted = task.status === "completed";
  return (
    <div><span
      title={task.title}
      className={`flex items-center gap-1 text-[10px]
        md:text-xs rounded-md px-2 py-1 w-full min-w-0
        ${isCompleted ? "opacity-50 line-through" : ""}`}
      style={{
        backgroundColor: `${color}20`,
        color: color
      }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full shrink-0"
        style={{ backgroundColor: color }}
      />

      <span className="truncate">
        {task.title}
      </span>
    </span></div>
  )
}
