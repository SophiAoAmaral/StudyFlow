import React from 'react'
import { Pencil } from "lucide-react";

export const SubjectCard = ({subject}) => {
      const initials = subject.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  const color = subject.color || "#6366f1";
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5">

      <div className="flex items-center gap-3">

        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center font-bold shrink-0"
          style={{
            backgroundColor: `${color}20`,
            color: color
          }}
        >
          {initials}
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-800">
            {subject.name}
          </h3>

          <p className="text-sm text-gray-500">
            {subject.professor || "Professor não informado"}
          </p>
        </div>

        <button
          type="button"
          className="text-gray-400 hover:text-indigo-600"
          aria-label="Editar matéria"
        >
          <Pencil size={16} />
        </button>

      </div>

    </div>
  )
}
