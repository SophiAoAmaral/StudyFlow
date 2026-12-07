import React from 'react'
import { useState, useEffect, useRef } from "react";
import { Ellipsis,Calendar, Pencil, Trash2 } from "lucide-react";

export const TaskCard = ({task, onToggleTask, onMoveTask, onEditTask, onDeleteTask }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
     const isCompleted = task.status === "completed";
     const subjectName = task.subjects?.name || "Sem matéria"
     const subjectColor = task.subjects?.color || "#9ca3af";
     const menuRef = useRef(null);

     const dueDate = task.due_date
        ? new Date(task.due_date.slice(0, 10) + "T00:00:00")
            .toLocaleDateString("pt-BR", {
                day: "numeric",
                month: "short"
            })
        : "Sem prazo";

        const handleMove = (newStatus) => {
        setIsMenuOpen(false);
        onMoveTask(task, newStatus);
        };

        useEffect(() => {
         const handleClickOutside = (event) => {

            if (
            menuRef.current &&
            !menuRef.current.contains(event.target)
            ) {
            setIsMenuOpen(false);
            }

        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
        }, []);
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 min-w-0">
      <div className="flex items-start gap-2">
        <input
          type="checkbox"
          checked={isCompleted}
          onChange={() => onToggleTask(task)}
          readOnly
          className="w-4 h-4 mt-1 accent-indigo-600 cursor-pointer"
        />

        <h3
          className={`flex-1 min-w-0 break-words text-sm font-medium ${
            isCompleted ? "line-through text-gray-400" : "text-gray-800"
          }`}
        >
          {task.title}
        </h3>

        <div className="relative"  ref={menuRef}>
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-gray-400 hover:text-gray-700 cursor-pointer"
            aria-label="Opções da tarefa"
            aria-expanded={isMenuOpen}
          >
            <Ellipsis size={18} />
          </button>

          {isMenuOpen && (
            <div className="absolute right-0 top-7 z-20 w-56 bg-white border border-gray-200 rounded-xl shadow-lg p-1">
              <button
                type="button"
                onClick={() => {
                  setIsMenuOpen(false);
                  onEditTask(task);
                }}
                className="flex items-center gap-2 w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg cursor-pointer"
              >
                <Pencil size={15} />
                Editar tarefa
              </button>

              <hr className="border-gray-100 my-1" />

              <button
                type="button"
                onClick={() => handleMove("pending")}
                className="flex items-center gap-2 w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg cursor-pointer"
              >
                <span className="w-2 h-2 rounded-full bg-gray-400" />
                Mover para pendentes
              </button>

              <button
                type="button"
                onClick={() => handleMove("in_progress")}
                className="flex items-center gap-2 w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg cursor-pointer"
              >
                <span className="w-2 h-2 rounded-full bg-indigo-500" />
                Mover para em andamento
              </button>

              <button
                type="button"
                onClick={() => handleMove("completed")}
                className="flex items-center gap-2 w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg cursor-pointer"
              >
                <span className="w-2 h-2 rounded-full bg-green-500" />
                Marcar como concluída
              </button>

              <hr className="border-gray-100 my-1" />

              <button
                type="button"
                onClick={() => {
                  setIsMenuOpen(false);
                  onDeleteTask(task);
                }}
                className="flex items-center gap-2 w-full px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
              >
                <Trash2 size={15} />
                Excluir tarefa
              </button>
            </div>
          )}
        </div>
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
            color: subjectColor,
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
  );
}
