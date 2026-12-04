import React from 'react'
import { Pencil,  Trash2 } from "lucide-react";

export const SubjectCard = ({subject, onEdit, onDelete }) => {
      const initials = subject.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  const color = subject.color || "#6366f1";
  const studyHours = Math.floor(subject.studyMinutes / 60);
  const lastSession = subject.lastSession
  ? new Date(subject.lastSession).toLocaleDateString("pt-BR")
  : "Nenhuma";
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5">
      <div className="flex  items-center gap-3">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center font-bold shrink-0"
          style={{
            backgroundColor: `${color}20`,
            color: color,
          }}
        >
          {initials}
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-800">{subject.name}</h3>

          <p className="text-sm text-gray-500">
            {subject.professor || "Professor não informado"}
          </p>
        </div>

        <button
          type="button"
          className="text-gray-400 hover:text-indigo-600"
          aria-label="Editar matéria"
          onClick={() => onEdit(subject)}
        >
          <Pencil size={16} />
        </button>
        <button
          type="button"
          onClick={() => onDelete(subject)}
          className="text-red-400 hover:text-red-600 bg-red-600/20 p-2 rounded-2xl cursor-pointer transition"
          aria-label="Excluir matéria"
        >
          <Trash2 size={16} />
        </button>
      </div>
      <div className="flex items-baseline gap-2 mt-5">
        <span className="text-2xl font-bold text-gray-800">{studyHours}h</span>

        <span className="text-xs text-gray-500">
          de {subject.target_hours}h planejadas
        </span>
      </div>
      <div className="mt-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs text-gray-500">Progresso</span>

          <span className="text-xs font-semibold">{subject.progress}%</span>
        </div>

        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all"
            style={{
              width: `${Math.min(subject.progress, 100)}%`,
              backgroundColor: color,
            }}
          />
        </div>
      </div>
      <div className="flex justify-between items-center gap-2 border-t border-gray-100 mt-4 pt-4">
        <span className="text-xs text-gray-500">
          {subject.openTasks} tarefas abertas
        </span>

        <span className="text-xs text-gray-500">
          Última sessão: {lastSession}
        </span>
      </div>
    </div>
  );
}
