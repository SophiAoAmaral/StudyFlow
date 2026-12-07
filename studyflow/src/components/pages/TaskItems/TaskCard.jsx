import React from 'react'
import { Ellipsis,Calendar } from "lucide-react";

export const TaskCard = ({task}) => {
     const isCompleted = task.status === "completed";
     const subjectName = task.subjects?.name || "Sem matéria"
     const subjectColor = task.subjects?.color || "#9ca3af";

     const dueDate = task.due_date
        ? new Date(task.due_date.slice(0, 10) + "T00:00:00")
            .toLocaleDateString("pt-BR", {
                day: "numeric",
                month: "short"
            })
        : "Sem prazo";

  return (
        <div className="bg-white border border-gray-200 rounded-xl p-4 min-w-0">

      <div className="flex items-start gap-2">

        <input
          type="checkbox"
          checked={isCompleted}
          readOnly
          className="w-4 h-4 mt-1 accent-indigo-600 cursor-pointer"
        />

        <h3
          className={`flex-1 min-w-0 break-words text-sm font-medium ${
            isCompleted
              ? "line-through text-gray-400"
              : "text-gray-800"
          }`}
        >
          {task.title}
        </h3>

        <button
          type="button"
          className="text-gray-400 hover:text-gray-700 cursor-pointer"
          aria-label="Opções da tarefa"
          
        >
          <Ellipsis size={18} />
        </button>

      </div>

      {task.description && (
        <p className="text-xs text-gray-500 mt-2 break-words">
          {task.description}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 mt-4">

       
        <div
            className="flex items-center gap-2 rounded-md px-2 py-1 text-xs"
            style={{
            backgroundColor: `${subjectColor}15`,
            color: subjectColor
            }}
        >

            <div
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: subjectColor }}
            />

            {subjectName}

        </div>

  
        <div className="flex items-center gap-1 text-xs text-gray-500">

            <Calendar size={14} />

            <span>{dueDate}</span>

        </div>

        </div>

    </div>
  )
}
